// Modello della moka (Bialetti Moka Express 3 tazze).
// Parte termofluidica calibrata su Navarini et al., Appl. Therm. Eng. 29 (2009) 998–1004.
// Parte chimica con parametri di letteratura, non calibrati sulla moka.
// Stesse equazioni di moka_model.py e moka_extraction.py, integrate con Runge-Kutta 4.
(function (root) {
  'use strict';

  const P_ATM = 101325, R = 8.314, C_W = 4.186, RHO_W = 0.96, G = 9.81, T_AMB = 25;

  const GEO = {
    V_tank: 220, m_water: 150, V_funnel: 50, L_ref: 0.021, dose_ref: 15,
    rho_coffee: 1.19, head: 0.10, m_residual: 30
  };
  // tau_g, m_c, C_s, h_b, C_al, kappa_inf: calibrati sulle tabelle 1–2 di Navarini (400 W)
  const PAR = {
    eta: 0.55, C_al: 274.177, h_loss: 0.9, tau_g: 13.84, kappa0: 400, kappa_inf: 43.474,
    m_c: 13.197, kappa_imb: 5000, m_imb: 40, C_s: 51.569, h_b: 0.438, k_gb: 0.15
  };
  const CHEM = {
    pool_easy: 0.18, pool_hard: 0.12,      // g di solubili per g di caffè
    D90_easy: 2.0e-10, D90_hard: 1.0e-11,  // m²/s a 90 °C
    Ea_easy: 20e3, Ea_hard: 50e3,          // J/mol
    fines: 0.15, r_fines: 50e-6, c_sat: 0.35, N: 12
  };
  const D_REF = 450e-6;
  const T_STROMBOLI = 105;   // °C del pannello durante il gorgoglio (scenario)

  const pSat = T => 133.322 * Math.pow(10, 8.14019 - 1810.94 / (244.485 + Math.min(T, 180)));
  const muW = T => 1e-3 * Math.exp(-3.7188 + 578.919 / (-137.546 + T + 273.15));
  const softplus = x => x > 30 ? x : Math.log1p(Math.exp(x));

  function bedGeometry(dose) {
    const A = GEO.V_funnel * 1e-6 / GEO.L_ref;
    const epsRef = 1 - GEO.dose_ref / GEO.rho_coffee / GEO.V_funnel;
    let L, eps;
    if (dose <= GEO.dose_ref) { L = GEO.L_ref * dose / GEO.dose_ref; eps = epsRef; }
    else { L = GEO.L_ref; eps = 1 - dose / GEO.rho_coffee / GEO.V_funnel; }
    const kc = e => e ** 3 / (1 - e) ** 2;
    const voidCm3 = GEO.V_funnel * (L / GEO.L_ref) - dose / GEO.rho_coffee;
    return { A, L, perm: kc(eps) / kc(epsRef), voidCm3 };
  }

  /**
   * opts: power [W], dose [g], water [g], grind [µm], gurgle [s di gorgoglio dopo il primo]
   * Restituisce serie campionate ogni ~0,5 s e i numeri riassuntivi.
   */
  function simulate(opts = {}) {
    const power = opts.power ?? 400, dose = opts.dose ?? 15, mWater = opts.water ?? 150;
    const d = (opts.grind ?? 450) * 1e-6, gurgle = opts.gurgle ?? 0;
    const dt = opts.dt ?? 0.1;

    // ---------- termica ----------
    const { A, L, perm, voidCm3 } = bedGeometry(dose);
    const mImb = PAR.m_imb * voidCm3 / (GEO.V_funnel - GEO.dose_ref / GEO.rho_coffee);
    const V0 = GEO.V_tank - mWater - GEO.V_funnel;
    const T0 = T_AMB;
    const nAir = (P_ATM - pSat(T0)) * V0 * 1e-6 / (R * (T0 + 273.15));
    const mStop = mWater - GEO.m_residual;
    const Peff = PAR.eta * power;
    const grindPerm = (d / D_REF) ** 2;
    const lnKimb = Math.log(PAR.kappa_imb);

    const kappa = m => {
      const w = 1 / (1 + Math.exp(-(m - mImb) / 3));
      const kWet = PAR.kappa_inf + (PAR.kappa0 - PAR.kappa_inf) * Math.exp(-Math.max(m - mImb, 0) / PAR.m_c);
      return Math.exp((1 - w) * lnKimb + w * Math.log(kWet)) * perm * grindPerm * 9.869e-16;
    };
    const pressure = (Tg, V) => nAir * R * (Tg + 273.15) / (V * 1e-6) + pSat(Tg);
    const flow = (Tw, Tg, V) => {        // cm³/s
      const mOut = Math.max(V - V0, 0) * RHO_W;
      const dP = pressure(Tg, V) - P_ATM - 1000 * G * GEO.head;
      const Q = kappa(mOut) * A / (muW(Tw) * L) * 200 * softplus(dP / 200) * 1e6;
      return Q;                          // cm³/s
    };
    function thermalRhs(y) {
      const [Tw, Tg, V, Tb] = y;
      const mOut = Math.max(V - V0, 0) * RHO_W;
      const Q = flow(Tw, Tg, V), mdot = Q * RHO_W;
      const Ctank = (mWater - mOut) * C_W + PAR.C_al;
      const Cb = PAR.C_s + Math.min(mOut, mImb) * C_W;
      return [
        (Peff - PAR.h_loss * (Tw - T_AMB)) / Ctank,
        (Tw - Tg) / PAR.tau_g,
        Q,
        (mdot * C_W * (Tw - Tb) - PAR.h_b * (Tb - T_AMB) + PAR.k_gb * (Tg - Tb)) / Cb
      ];
    }

    // ---------- chimica ----------
    const N = CHEM.N, dw = mImb / N, doseCell = dose / N;
    const rC = d / 2;
    // sottopool: facile-fini, facile-granuli, difficile-fini, difficile-granuli
    const pool0 = [], Dk = [], Ea = [], rad = [], hard = [false, false, true, true];
    for (const [pool, D90, E] of [[CHEM.pool_easy, CHEM.D90_easy, CHEM.Ea_easy],
                                  [CHEM.pool_hard, CHEM.D90_hard, CHEM.Ea_hard]]) {
      for (const [frac, r] of [[CHEM.fines, CHEM.r_fines], [1 - CHEM.fines, rC]]) {
        pool0.push(pool * frac * doseCell); Dk.push(D90); Ea.push(E); rad.push(r);
      }
    }
    const P = 4, NP = N * P;
    // stato: S[N*P] nei granuli, Lq[N*P] disciolti nell'acqua degli strati, cup[P], acqua in tazza
    const size = 2 * NP + P + 1;
    let x = new Float64Array(size);
    for (let j = 0; j < N; j++) for (let i = 0; i < P; i++) x[j * P + i] = pool0[i];

    // buffer preallocati: il ciclo interno non crea oggetti
    const kRate = new Float64Array(P), cBuf = new Float64Array(P);
    const advA = new Float64Array(P), advB = new Float64Array(P);
    function chemRhs(y, out, m, q, T, h) {
      const TK = T + 273.15;
      for (let i = 0; i < P; i++)
        kRate[i] = Math.PI * Math.PI * Dk[i] * Math.exp(-Ea[i] / R * (1 / TK - 1 / 363.15)) / (rad[i] * rad[i]);
      let advIn = advA, advOut = advB;
      advIn.fill(0);
      let fOut = 0;
      for (let j = 0; j < N; j++) {
        const w = Math.min(Math.max(m - j * dw, 0), dw);
        const wet = w > 1e-6;
        // Nel passo in cui lo strato si riempie, esce solo l'acqua in eccesso.
        fOut = Math.min(q, Math.max(0, m - (j + 1) * dw) / h);
        let cTot = 0;
        for (let i = 0; i < P; i++) { cBuf[i] = wet ? y[NP + j * P + i] / w : 0; cTot += cBuf[i]; }
        const sat = Math.min(Math.max(1 - cTot / CHEM.c_sat, 0), 1);
        for (let i = 0; i < P; i++) {
          const rel = wet ? kRate[i] * y[j * P + i] * sat : 0;
          advOut[i] = fOut * cBuf[i];
          out[j * P + i] = -rel;
          out[NP + j * P + i] = rel + advIn[i] - advOut[i];
        }
        const tmp = advIn; advIn = advOut; advOut = tmp;
      }
      for (let i = 0; i < P; i++) out[2 * NP + i] = advIn[i];   // uscita dell'ultimo strato
      out[size - 1] = fOut;
    }
    const K1 = new Float64Array(size), K2 = new Float64Array(size), K3 = new Float64Array(size),
      K4 = new Float64Array(size), Y = new Float64Array(size);
    function chemStep(m, q, T, h) {
      chemRhs(x, K1, m, q, T, h);
      for (let i = 0; i < size; i++) Y[i] = x[i] + h / 2 * K1[i];
      chemRhs(Y, K2, m, q, T, h);
      for (let i = 0; i < size; i++) Y[i] = x[i] + h / 2 * K2[i];
      chemRhs(Y, K3, m, q, T, h);
      for (let i = 0; i < size; i++) Y[i] = x[i] + h * K3[i];
      chemRhs(Y, K4, m, q, T, h);
      for (let i = 0; i < size; i++) x[i] += h / 6 * (K1[i] + 2 * K2[i] + 2 * K3[i] + K4[i]);
    }
    function rk4(f, y, h) {
      const add = (a, b, s) => a.map((v, i) => v + s * b[i]);
      const k1 = f(y), k2 = f(add(y, k1, h / 2)), k3 = f(add(y, k2, h / 2)), k4 = f(add(y, k3, h));
      return y.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    }

    // ---------- integrazione ----------
    let y = [T0, T0, V0, T0], t = 0;
    const series = { t: [], m: [], Tw: [], Tb: [], p: [], bev: [], easy: [], hard: [], phase: [] };
    let nextSample = 0;
    const sample = (m, Tw, Tb, p, phase) => {
      let easy = 0, hrd = 0;
      for (let i = 0; i < P; i++) (hard[i] ? (hrd += x[2 * N * P + i]) : (easy += x[2 * N * P + i]));
      const bev = x[size - 1] + easy + hrd;
      series.t.push(t); series.m.push(m); series.Tw.push(Tw); series.Tb.push(Tb);
      series.p.push(p); series.bev.push(bev); series.easy.push(easy); series.hard.push(hrd);
      series.phase.push(phase);
    };
    let mOut = 0, guard = 0;
    while (mOut < mStop && guard++ < 400000) {
      const yn = rk4(thermalRhs, y, dt);
      const mNext = Math.max(yn[2] - V0, 0) * RHO_W;
      // Interpola l'ultimo passo fino all'istante in cui il livello raggiunge l'imbuto.
      const fraction = mNext > mStop ? (mStop - mOut) / (mNext - mOut) : 1;
      const h = dt * fraction;
      const mNew = Math.min(mNext, mStop);
      if (fraction < 1) y = y.map((v, i) => v + fraction * (yn[i] - v));
      else y = yn;
      chemStep(mNew, (mNew - mOut) / h, y[3], h);
      t += h; mOut = mNew;
      if (mOut < mStop && t >= nextSample) { sample(mOut, y[0], y[3], pressure(y[1], y[2]), 0); nextSample += 0.5; }
    }
    const thermEnd = { t, Tw: y[0], Tb: y[3], p: pressure(y[1], y[2]), m: mOut };
    sample(mOut, y[0], y[3], thermEnd.p, 0);
    const bevAtGurgle = series.bev[series.bev.length - 1];

    // ---------- gorgoglio (scenario): acqua surriscaldata e vapore ----------
    // massa extra 28·(1 − e^(−t/15)) g, pannello verso 105 °C con costante di 4 s
    if (gurgle > 0) {
      const t0 = t, Tb0 = y[3], m0 = mOut;
      while (t - t0 < gurgle - 1e-9) {
        const h = Math.min(dt, gurgle - (t - t0));
        const s = t - t0 + h;
        const mNew = m0 + 28 * (1 - Math.exp(-s / 15));
        const Tb = T_STROMBOLI + (Tb0 - T_STROMBOLI) * Math.exp(-s / 4);
        chemStep(mNew, (mNew - mOut) / h, Tb, h);
        t += h; mOut = mNew;
        if (s < gurgle - 1e-9 && t >= nextSample) { sample(mOut, thermEnd.Tw, Tb, thermEnd.p, 1); nextSample += 0.5; }
      }
      sample(mOut, thermEnd.Tw, T_STROMBOLI + (Tb0 - T_STROMBOLI) * Math.exp(-(t - t0) / 4), thermEnd.p, 1);
    }

    // ---------- riassunto ----------
    const n = series.t.length - 1;
    const bev = series.bev[n], solids = series.easy[n] + series.hard[n];
    // medie come nelle tabelle di Navarini, solo fino al primo gorgoglio
    const at = (arr, key, val) => { const i = series[key].findIndex(v => v >= val); return arr[i < 0 ? n : i]; };
    let wTw = 0, sTw = 0, wTb = 0, sTb = 0;
    for (let i = 1; i <= n; i++) {
      if (series.phase[i]) break;
      const dm = series.m[i] - series.m[i - 1];
      if (series.m[i] >= 10) { sTw += series.Tw[i] * dm; wTw += dm; }
      if (series.m[i] >= 50) { sTb += series.Tb[i] * dm; wTb += dm; }
    }
    let wCup = 0, sCup = 0;
    for (let i = 1; i <= n; i++) { const db = series.bev[i] - series.bev[i - 1]; sCup += series.Tb[i] * db; wCup += db; }
    return {
      series,
      opts: { power, dose, water: mWater, grind: d * 1e6, gurgle },
      mImb,
      summary: {
        tFirstRise: at(series.t, 'm', 10),          // s: l'acqua comincia a salire (10 g)
        tFirstDrop: at(series.t, 'bev', 0.5),       // s: prima goccia nel bricco
        tGurgle: thermEnd.t,
        TwStart: at(series.Tw, 'm', 10),
        TwEnd: thermEnd.Tw,
        TwMean: sTw / wTw,
        TbStart: at(series.Tb, 'm', 50),
        TbEnd: thermEnd.Tb,
        TbMean: sTb / wTb,
        TcupMean: sCup / wCup,
        pEnd: thermEnd.p / 1e5,
        bev, bevAtGurgle, solids,
        TDS: 100 * solids / bev,
        EY: 100 * solids / dose,
        hardShare: 100 * series.hard[n] / solids,
        ratio: bev / dose
      }
    };
  }

  const api = { simulate, GEO, PAR, CHEM };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MokaModel = api;
})(typeof window !== 'undefined' ? window : globalThis);
