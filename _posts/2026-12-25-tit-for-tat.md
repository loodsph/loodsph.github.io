---
layout: post
title: "Tit for Tat"
seo_title: "Dilemma del prigioniero: il Tit for Tat è davvero il migliore?"
date: 2026-12-25
categories: [scienza, filosofia]
tags: [teoria dei giochi, dilemma del prigioniero, cooperazione, evoluzione, simulazioni]
description: "Come ho implementato la Game Theory"
pixel_icon: "dilemma.png"
smooth_image: true
lang: it
ref: tit-for-tat
image:
  path: /assets/social/tit-for-tat.png
  width: 1200
  height: 630
---

Dice Adler che quasi tutti i disagi psicologici nascono o si manifestano dentro i rapporti con gli altri e io sono fondamentalmente d'accordo. Non esiste (per fortuna) il manuale d'istruzioni dei rapporti umani (almeno non ancora). Quindi viene abbastanza spontaneo (almeno a me) chiedersi quale sia il modo ottimale per gestirli. Non il migliore, quello è personale, ma credo che esistano dei comportamenti che funzionano meglio di altri.

Io credo che la *Game theory*, in fondo, sia anche questo: un tentativo di razionalizzare e ottimizzare i rapporti tra le persone.

Ci sono delle piccole premesse.

Non vuole essere un'analisi "morale", ma utilitaristica. Vedremo che le due cose spesso coincidono.

### Cos'è un gioco a somma zero?

Sostanzialmente è un gioco in cui uno vince e l'altro perde: scacchi, calcio ecc.

Un esempio di gioco non a somma zero è: tu hai la pasta, io ho l'olio e un altro ha i legumi. Possiamo scambiarci eque quantità di calorie nei rispettivi alimenti per fare tutti un'alimentazione molto meglio bilanciata. Nessuno ha dovuto perdere perché l'altro guadagnasse.

{% include chartjs.html defer=true %}
{% raw %}
<style>
/* Figure di «Pan per focaccia». Le variabili chiaro/scuro del blog guidano anche i canvas. */
.post-content figure.pf {
  --pf-ink: var(--text-color);
  --pf-muted: var(--text-muted);
  --pf-paper: var(--card-bg);
  --pf-grid: var(--border-color);
  --pf-tft: #5362bd;
  --pf-tf2t: #11766a;
  --pf-gen: #cf9200;
  --pf-altre: #8d8d8d;
  --pf-tra: #bb502f;
  --pf-south: #a23b72;
  color-scheme: light;
  box-sizing: border-box;
  scroll-margin-top: 5rem;
  width: 100%;
  margin: 2rem auto;
  padding: clamp(.8rem, 3vw, 1.35rem);
  border: 1px solid var(--pf-grid);
  border-radius: 16px;
  background: var(--pf-paper);
  box-shadow: var(--card-shadow);
  color: var(--pf-ink);
  font-size: .92rem;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
:root[data-theme="dark"] .post-content figure.pf {
  --pf-tft: #adb6ff;
  --pf-tf2t: #5cd5bc;
  --pf-gen: #e2b25c;
  --pf-altre: #8f8f8f;
  --pf-tra: #ff987c;
  --pf-south: #f39ac4;
  color-scheme: dark;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .post-content figure.pf {
    --pf-tft: #adb6ff;
    --pf-tf2t: #5cd5bc;
    --pf-gen: #e2b25c;
    --pf-altre: #8f8f8f;
    --pf-tra: #ff987c;
    --pf-south: #f39ac4;
    color-scheme: dark;
  }
}
.pf *, .pf *::before, .pf *::after { box-sizing: border-box; }
.pf [hidden] { display: none; }
.pf-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: .3rem .8rem;
  margin-bottom: 1rem;
}
.pf-heading strong { font-size: 1.18rem; letter-spacing: -.02em; }
.pf-heading span { font-size: .78rem; font-weight: 600; color: var(--pf-tra); }
.pf-controls {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.4rem;
  align-items: end;
}
.pf label { font-size: .85rem; font-weight: 550; }
.pf-range {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  gap: .25rem .4rem;
}
.pf input { cursor: pointer; margin: 0; accent-color: var(--pf-tra); }
.pf input[type="range"] { grid-column: 1 / -1; width: 100%; height: 23px; }
.pf-value { color: var(--pf-tra); font-weight: 700; text-align: right; }
.pf-select { display: grid; gap: .3rem; }
.pf select, .pf button {
  padding: .5rem .75rem;
  border-radius: 7px;
  border: 1px solid var(--pf-grid);
  color: var(--pf-ink);
  background: var(--bg-color);
  font: inherit;
  font-size: .86rem;
  cursor: pointer;
}
.pf select { width: 100%; }
.pf button { justify-self: end; }
.pf button:disabled { opacity: .45; cursor: default; border-color: var(--pf-grid); }
#pf-soglia .pf-select { grid-column: 1 / -1; }
.pf select:hover, .pf button:hover { border-color: var(--pf-tra); }
.pf :focus-visible { outline: 2px solid var(--pf-tra); outline-offset: 3px; }
.pf-check { grid-column: 1 / -1; display: flex; align-items: center; gap: .55rem; cursor: pointer; }
.pf-check input { width: 17px; height: 17px; }
.pf-plot { position: relative; height: clamp(270px, 44vw, 340px); margin: 1rem auto; }
.pf-moves { margin: 1.1rem 0 .7rem; }
.pf-moves canvas { display: block; width: 100%; }
.pf canvas { max-width: 100%; }
.pf-key { display: flex; flex-wrap: wrap; gap: .3rem 1.1rem; margin-bottom: 1rem; font-size: .8rem; color: var(--pf-muted); }
.pf-key span { display: inline-flex; align-items: center; gap: .4rem; }
.pf-key i { width: 11px; height: 11px; border-radius: 2px; display: inline-block; }
.pf-key .c { background: var(--pf-tf2t); opacity: .32; }
.pf-key .d { background: var(--pf-tra); }
.pf-key .e { background: var(--pf-ink); width: 5px; height: 5px; border-radius: 50%; }
.pf-results {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: .5rem;
}
.pf-results div {
  padding: .55rem;
  background: var(--bg-color);
  border: 1px solid var(--pf-grid);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
@supports (grid-template-rows: subgrid) {
  .pf-results div {
    display: grid;
    grid-row: span 3;
    grid-template-rows: subgrid;
    row-gap: .15rem;
  }
}
.pf-results span { font-size: .78rem; color: var(--pf-muted); }
.pf-results strong { font-size: 1.05rem; overflow-wrap: anywhere; }
.pf-results small { font-size: .76rem; font-weight: 400; color: var(--pf-muted); }
.pf-table { overflow-x: auto; }
.post-content .pf-table table {
  display: table;
  width: 100%;
  margin: 1.1rem 0;
  border: 0;
  border-collapse: collapse;
  font-size: .88rem;
  line-height: 1.3;
}
.post-content .pf-table table :is(th, td) {
  padding: .5rem .45rem;
  border: 0;
  border-bottom: 1px solid var(--pf-grid);
  background: none;
  color: var(--pf-ink);
  text-align: right;
}
.post-content .pf-table table th { font-size: .76rem; font-weight: 600; color: var(--pf-muted); vertical-align: bottom; }
.post-content .pf-table table tr { background: none; }
.post-content .pf-table table :is(th, td):nth-child(1) { width: 2rem; color: var(--pf-muted); }
.post-content .pf-table table :is(th, td):nth-child(2) { text-align: left; }
.post-content .pf-table table td:nth-child(4) { font-weight: 700; }
.post-content .pf-table table tr.tft td { color: var(--pf-tft); font-weight: 700; }
.post-content figure.pf figcaption {
  text-align: left;
  color: var(--pf-muted);
  font-size: .82rem;
  line-height: 1.55;
  margin: 1rem 0 0;
  font-style: normal;
}
.pf-fallback { color: var(--pf-muted); }
@media (max-width: 700px) {
  .pf-results { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 550px) {
  .pf-controls { grid-template-columns: 1fr; gap: .6rem; }
  .pf-plot { height: 300px; }
  .pf-results strong { font-size: .95rem; }
  .post-content .pf-table table { font-size: .82rem; }
  .post-content .pf-table table :is(th, td) { padding: .42rem .2rem; }
  .post-content .pf-table table :is(th, td):nth-child(1) { width: 1.4rem; }
  .post-content .pf-table table :is(th, td):nth-child(2) { width: 42%; padding-left: .5rem; }
}
</style>
{% endraw %}

### Le regole del gioco

Il gioco di cui parliamo si chiama *dilemma del prigioniero*. Si gioca in due. A ogni turno ciascuno sceglie se cooperare o tradire, senza sapere cosa sta scegliendo l'altro.

I punti si assegnano così:

- **cooperiamo tutti e due:** 3 punti a testa;
- **uno tradisce e l'altro coopera:** 5 punti a chi tradisce, 0 a chi coopera;
- **tradiamo tutti e due:** 1 punto a testa.

Si va avanti per molti turni e alla fine si sommano i punti. Lo scopo è farne il più possibile. Farne più dell'altro non è richiesto.

Manca una regola: nessuno dei due sa quando finisce la partita.

Se i turni fossero 200 e lo sapessimo, all'ultimo saprei già cosa fare. Tradisco, perché prendo comunque più punti e l'altro non ha più modo di farmela pagare. L'altro ovviamente pensa la stessa cosa, quindi il turno 200 è già deciso. Ma allora l'ultimo in cui c'è qualcosa da decidere è il 199, e lì vale lo stesso ragionamento. Poi il 198, il 197 e così via, fino a tradirci dal primo turno.

Se invece non so quando finisce, può sempre esserci un turno dopo, e quello che faccio adesso me lo posso ritrovare davanti.

Questa cosa è **molto importante**: implica che se avremo una sola interazione mi conviene cercare di farti collaborare e poi non collaborare a mia volta. Se invece avremo ulteriori interazioni (come nella realtà) la mia convenienza a fregarti cambia.

Qui sotto potete far giocare due strategie una contro l'altra. Le partite del simulatore durano 200 turni, ma le strategie non lo sanno. Per cominciare ne bastano due: *Sempre Tradisce*, che fa quello che dice il nome, e *Tit for Tat*, che al primo turno coopera e poi copia l'ultima mossa dell'altro.

<figure id="pf-partita" class="pf">
  <div class="pf-heading"><strong>Una partita, mossa per mossa</strong><span>Partita simulata</span></div>
  <div class="pf-body" hidden>
    <div class="pf-controls"></div>
    <div class="pf-moves"><canvas role="img" aria-label="Le mosse di una partita"></canvas></div>
    <div class="pf-key"><span><i class="c"></i>coopera</span><span><i class="d"></i>tradisce</span><span><i class="e"></i>mossa sbagliata</span></div>
    <div class="pf-results" aria-live="polite" aria-atomic="true"></div>
  </div>
  <div class="pf-fallback">Dopo duecento turni Sempre Tradisce batte il Tit for Tat 204 a 199. Due Tit for Tat pareggiano 600 a 600. La versione interattiva richiede JavaScript.</div>
  <figcaption>Ogni colonna è un turno: sopra il primo giocatore, sotto il secondo. Si legge da sinistra a destra, una fascia dopo l’altra.</figcaption>
</figure>

Nei menu ci sono undici strategie, se volete provarle una contro l'altra.

| Strategia | Cosa fa |
|---|---|
| Sempre Coopera | Coopera, qualunque cosa tu faccia |
| Sempre Tradisce | Tradisce, qualunque cosa tu faccia |
| Casuale | Tira una moneta |
| Tit for Tat (TFT) | Comincia cooperando, poi copia la tua ultima mossa |
| TFT Sospettoso | Come il Tit for Tat, ma comincia tradendo |
| TFT Generoso | Come il Tit for Tat, ma perdona un tradimento su dieci |
| Tit for Two Tats | Tradisce solo se lo tradisci due volte di fila |
| Rancoroso | Coopera finché non lo tradisci. Poi tradisce per sempre |
| Pavlov | Se la mossa gli ha reso bene la ripete, altrimenti cambia |
| ZD Estorsiva | Coopera ogni tanto, quanto basta per guadagnare più di te |
| ZD Generosa | Il contrario: se c'è da rimetterci, ci rimette lei |

ZD sta per *zero-determinant*, una famiglia di strategie [descritta nel 2012](https://doi.org/10.1073/pnas.1206569109) da William Press e Freeman Dyson (sì, quello della sfera).

## Il torneo

Una partita sola dice poco, perché quanto rende una strategia dipende da chi ha davanti. Per confrontarle bisogna farle giocare tutte contro tutte e sommare i punti.

È quello che ha fatto il politologo Robert Axelrod. Ha chiesto a degli esperti di mandargli una strategia ciascuno, scritta come programma. Al [primo torneo](https://doi.org/10.1177/002200278002400101) ne sono arrivate 14 e ha vinto la più corta di tutte: il Tit for Tat, mandato da Anatol Rapoport.

Poi Axelrod ha spedito ai partecipanti l'analisi dei risultati e ne ha organizzato [un altro](https://doi.org/10.1177/002200278002400301). Questa volta le strategie erano 62, e chi le scriveva sapeva già chi aveva vinto e perché. Ha vinto di nuovo il Tit for Tat.

Quelli che seguono sono i risultati del secondo torneo, come [li racconta Douglas Hofstadter](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/AxelrodComputerTournaments.ExcerptsFromHofstadterSciAmArticle.1983.pdf) (sì, parleremo di quel capolavoro incredibile).

Queste sono le prime otto.

| | Chi l'ha mandata | Come gioca | Tradisce per prima? |
|---|---|---|---|
| 1 | Anatol Rapoport | Tit for Tat | No |
| 2 | Danny Champion | Coopera per 10 turni, fa il Tit for Tat per 15, poi risponde solo a chi tradisce spesso | No |
| 3 | Otto Borufsen | Tit for Tat, ma se ci si tradisce a vicenda prova a fare pace | No |
| 4 | Rob Cave | A chi tradisce risponde una volta su due, finché non esagera | No |
| 5 | William Adams | Lascia correre i primi tradimenti, poi risponde solo ad alcuni | No |
| 6 | Jim Graaskamp e Ken Katzen | Tit for Tat, ma se sta facendo pochi punti tradisce per sempre | No |
| 7 | Herb Weiner | Tit for Tat, ma ogni tanto perdona | No |
| 8 | Paul Harrington | Tit for Tat fino al turno 37, poi ogni tanto ci prova | **Sì** |

Quasi tutte partono dal Tit for Tat e ci aggiungono qualcosa, ma l'originale è rimasto davanti. I piazzamenti vengono da [uno studio del 2025](https://arxiv.org/html/2510.15438v1) che ha rifatto il torneo con i programmi di allora, le descrizioni dalla [libreria Axelrod](https://github.com/Axelrod-Python/Axelrod), che li ha riscritti in Python.

### Cosa hanno in comune le prime

La prima caratteristica si legge direttamente in classifica: **non tradiscono mai per prime**. Vale per 14 delle prime 15, l'eccezione è Harrington. Tra le ultime 15 ce n'è una sola.

Le altre sono le qualità con cui Axelrod ha spiegato il successo del Tit for Tat.

- **Reagisce.** Se lo tradisci, risponde subito.
- **Perdona.** Se ricominci a cooperare, ricomincia anche lui.
- **È chiaro.** Si capisce in fretta come ragiona, e quindi si capisce che conviene cooperare. No overthinking.
- **Non è invidioso.** Non cerca di fare più punti dell'altro. Anzi, finché nessuno sbaglia una mossa non può proprio farli: al massimo pareggia. Ha vinto due tornei senza battere nessuno.

### Perché le altre non hanno funzionato

- **Quelle che ci provavano.** Alcuni programmi ogni tanto tradivano, per vedere come reagiva l'altro. Qualcuno ci cascava, ma il più delle volte la fiducia si rompeva e ci rimettevano anche loro.
- **Quelle che non perdonavano.** Chi puniva un tradimento in modo esagerato ha fatto meno punti del Tit for Tat, che restituisce il colpo ed è subito pronto a ricominciare.
- **Quelle troppo buone.** Il Tit for Two Tats lascia correre il primo tradimento e risponde solo al secondo di fila. Se qualcuno lo avesse iscritto al primo torneo, lo avrebbe vinto. Al secondo lo ha iscritto il biologo John Maynard Smith ed è arrivato 24°. Nel frattempo qualcuno aveva pensato che dei buoni ci si può approfittare.

## Scegliere con chi giocare

Lo stesso Tit for Tat può perdere o stravincere, dipende da chi ha intorno.

Prendiamo un gruppo di dieci, dove ognuno gioca una partita da 200 turni con tutti gli altri. I cattivi sono dei Sempre Tradisce, i buoni sono dei Tit for Tat. Questi sono i punti che ha ciascuno alla fine.

| Buoni nel gruppo | Punti di un buono | Punti di un cattivo |
|---|---:|---:|
| 1 su 10 | 1791 | 1804 |
| 2 su 10 | 2192 | 1808 |
| 3 su 10 | 2593 | 1812 |
| 5 su 10 | 3395 | 1820 |
| 7 su 10 | 4197 | 1828 |
| 9 su 10 | 4999 | 1836 |

Da solo in mezzo a nove cattivi, il Tit for Tat perde. Al primo turno coopera con tutti, tutti lo fregano, e quei punti non li recupera più. Basta però che i buoni siano due e passano in testa, perché quando giocano tra loro fanno 600 punti a testa. Da lì in poi ogni buono in più al posto di un cattivo vale 401 punti per gli altri buoni e 4 per i cattivi.

In tutte le righe il Tit for Tat gioca allo stesso modo. Cambia solo chi ha intorno.

Buoni però non vuol dire ingenui. Se al posto degli altri Tit for Tat ci fossero dei Sempre Coopera, il nostro farebbe gli stessi punti, ma in testa ci sarebbero sempre i cattivi, che da ogni ingenuo ne prendono 1000.

Al nostro cosa importa, se i suoi punti non cambiano? Importa perché in mezzo agli ingenui converrebbe anche a lui tradire. Con otto ingenui e un cattivo passerebbe da 4999 punti a 8200. Se al posto degli ingenui ci fossero dei Tit for Tat, invece, scenderebbe a 1832.

In un torneo gli avversari ti capitano. Nella vita, almeno in parte, possiamo sceglierli, e conviene farlo con cura: se intorno ho solo persone che tradiscono, comportarmi bene non basta. Per questo credo che **la selezione dell'interlocutore sia una delle più alte forme di amor proprio**.

## Quando qualcuno "sbaglia"

Anche tra persone scelte bene capita di sbagliare. Ci si fraintende, si risponde di fretta, si manda il messaggio alla persona sbagliata.

Finora nessuno ha mai sbagliato una mossa. Qui sotto invece giocano due Tit for Tat, quindi due buoni, e ogni tanto una mossa esce al contrario: uno voleva cooperare e invece tradisce, o viceversa.

<figure id="pf-eco" class="pf">
  <div class="pf-heading"><strong>Due Tit for Tat che sbagliano</strong><span>Partita simulata</span></div>
  <div class="pf-body" hidden>
    <div class="pf-controls"></div>
    <div class="pf-moves"><canvas role="img" aria-label="Le mosse di una partita"></canvas></div>
    <div class="pf-key"><span><i class="c"></i>coopera</span><span><i class="d"></i>tradisce</span><span><i class="e"></i>mossa sbagliata</span></div>
    <div class="pf-results" aria-live="polite" aria-atomic="true"></div>
  </div>
  <div class="pf-fallback">Dopo un solo errore due Tit for Tat si tradiscono un turno a testa e scendono da 3 a 2,5 punti a turno. La versione interattiva richiede JavaScript.</div>
  <figcaption>La partita di apertura l’ho scelta io, perché ci passa dentro un po’ di tutto. «Rigioca» estrae altri errori.</figcaption>
</figure>

All'inizio cooperano tranquilli. Poi uno sbaglia, l'altro restituisce il colpo, il primo lo restituisce a sua volta, e da lì si tradiscono un turno a testa. Nel grafico è la scacchiera. Un altro errore può rimettere tutto a posto, oppure farli finire a tradirsi tutti e due a ogni turno.

Nessuno dei due è diventato cattivo. Il Tit for Tat perdona, ma solo dopo aver restituito il colpo, e se anche l'altro fa così non ne escono più. Senza errori farebbero 600 punti a testa. Con una mossa sbagliata su cento scendono in media a circa 490, con una su venti a circa 460.

Per fermare la catena basta che ogni tanto qualcuno lasci correre. Il TFT Generoso perdona un tradimento su dieci, e con una mossa sbagliata su venti due Generosi fanno ancora circa 535 punti a testa.

### La dose del perdono

Perdonare ogni tanto aiuta, ma se si perdona troppo qualcuno se ne approfitta. Rimane da stabilire quanto, che per un farmacista è una domanda abbastanza familiare.

<figure id="pf-dose" class="pf">
  <div class="pf-heading"><strong>La dose del perdono</strong><span>Valori attesi</span></div>
  <div class="pf-body" hidden>
    <div class="pf-controls"></div>
    <div class="pf-plot"><canvas role="img" aria-label="Punti a turno in funzione della probabilità di perdonare"></canvas></div>
    <div class="pf-results" aria-live="polite" aria-atomic="true"></div>
  </div>
  <div class="pf-fallback">Con il 5% di mosse sbagliate, perdonare un tradimento su dieci porta la media tra generosi da 2,29 a 2,68 punti a turno. Un traditore in mezzo a loro ne fa 1,68. La versione interattiva richiede JavaScript.</div>
  <figcaption>La dose è la probabilità con cui un TFT Generoso perdona un tradimento. Il cerchio segna il punto oltre il quale, in un mondo di generosi, conviene tradire sempre.</figcaption>
</figure>

La linea verde è il beneficio: i punti che fanno tra loro due generosi, con una mossa sbagliata su venti. La linea rossa è la tossicità: i punti di un Sempre Tradisce finito in mezzo a loro. Qui sono contati a turno, quindi 3 vuol dire cooperare sempre.

Una dose piccola fa già buona parte del lavoro. Senza perdono i due fanno 2,29 punti a turno, perdonando un tradimento su dieci ne fanno 2,68. Con uno su tre, cioè più del triplo della dose, arrivano a 2,86.

A chi se ne approfitta, invece, ogni aumento di dose rende quanto quello prima. Oltre il 46% tradire sempre rende più che essere generosi.

La linea tratteggiata è una soglia più bassa, uno su tre. Se ti tradisco una volta sola guadagno 2 punti, perché ne prendo 5 invece di 3. Se al turno dopo me la fai pagare ne perdo 3, perché ne prendo 0 invece di 3. Se però mi perdoni più di una volta su tre, in media mi conviene provarci. È la dose del *Generous Tit for Tat* di [Nowak e Sigmund](https://doi.org/10.1038/355250a0).

Il 46% e l'uno su tre valgono per questo gioco, non per le persone. Basta cambiare i punti o la frequenza degli errori e le soglie si spostano. Quello che resta è che una soglia c'è.

Quindi conviene perdonare ogni tanto, ma non così spesso che qualcuno possa contarci.

## Se solo fossimo buoni

Qui vorrei aprire una riflessione più generale. Ho messo "sbaglia" tra virgolette perché esistono errori in buona e in cattiva fede.

Mi pare assolutamente scontato che il "male" esista. Penso sia inevitabile che anche solo per puro caso uno ~~stronzo~~ speciale nasca. E per quanto piccola possa essere la probabilità che ne nasca uno, se siamo otto miliardi, di speciali ne avremo un discreto assortimento.

Per questo trovo abbastanza impraticabili tutte le ideologie che a un certo punto del ragionamento prevedono che, se solo [aggiungi condizione], allora il mondo sarebbe giusto.

Se non esistesse il denaro non avremmo disuguaglianze e saremmo tutti *compagni*. Ora, nell'esempio della pasta e dell'olio il denaro non esisteva e io avevo comunque la possibilità di farmi dare la pasta e i legumi e tenermi l'olio.

La stessa perplessità ce l'ho quando sento dire che finché ci sarà anche un solo caso di femminicidio vorrà dire che tutto il sistema è corrotto. Che il modo in cui è organizzata una società possa influire sulla probabilità che qualcuno ammazzi la propria compagna mi sembra assolutamente ragionevole. Che esista un modo di organizzarla che porti questa probabilità a zero mi sembra molto meno ragionevole. (Di questo, di quanto oscillano i numeri piccoli, della piramide della violenza e di piramidi varie parleremo in un altro post.)

Quello che mi interessa sapere di un sistema, quindi, è quanto bene funzioni **una volta ammesso che gli speciali esistono**, quanti danni possano fare e, soprattutto, quanto convenga esserlo.

Anche perché, se solo fossimo tutti buoni, del Tit for Tat potevamo tranquillamente fare a meno.

Bastava *Sempre Coopera*.

{% raw %}
<script>
/* «Pan per focaccia»: motore e figure. Nessuna libreria oltre a Chart.js, che il blog ha già. */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ il gioco
     1 = coopera, 0 = tradisce. I punti sono quelli di Axelrod. */
  const TURNI = 200;
  const punti = (io, tu) => io ? (tu ? 3 : 0) : (tu ? 5 : 1);

  /* -------------------------------------------------------------- le strategie
     Ogni strategia è un automa: s0 è lo stato di partenza, p[s] la probabilità di
     cooperare nello stato s, poi(s, io, tu) lo stato dopo le due mosse.
     Lo stesso automa gioca le partite e serve a calcolare i punteggi attesi. */
  const copia = (s0, perdono) => ({ s0, p: [1, perdono], poi: (s, io, tu) => tu ? 0 : 1 });
  const ricorda = v => ({ s0: 4, p: [...v, 1], poi: (s, io, tu) => io ? (tu ? 0 : 1) : (tu ? 2 : 3) });
  const fissa = p => ({ s0: 0, p: [p], poi: () => 0 });

  const STRATEGIE = {
    tft: ['Tit for Tat', copia(0, 0)],
    tf2t: ['Tit for Two Tats', { s0: 0, p: [1, 1, 0], poi: (s, io, tu) => tu ? 0 : Math.min(2, s + 1) }],
    gtft: ['TFT Generoso', copia(0, 0.1)],
    grim: ['Rancoroso', { s0: 0, p: [1, 0], poi: (s, io, tu) => s || !tu ? 1 : 0 }],
    pav: ['Pavlov', ricorda([1, 0, 0, 1])],
    stft: ['TFT Sospettoso', copia(1, 0)],
    rand: ['Casuale', fissa(0.5)],
    allc: ['Sempre Coopera', fissa(1)],
    alld: ['Sempre Tradisce', fissa(0)],
    // Press e Dyson: estorsiva con rapporto 3, generosa con rapporto 2 (la ZDGTFT-2 di Stewart e Plotkin)
    zde: ['ZD Estorsiva', ricorda([9 / 13, 0, 7 / 13, 0])],
    zdg: ['ZD Generosa', ricorda([1, 1 / 8, 1, 1 / 4])]
  };
  const TUTTE = Object.keys(STRATEGIE);
  const nome = id => STRATEGIE[id][0];
  const automa = id => STRATEGIE[id][1];

  /* Southampton, con le regole descritte dagli autori. Le due sequenze d'apertura sono inventate. */
  const MANO_CAPO = [0, 0, 1, 1, 0], MANO_COMPLICE = [0, 1, 0, 1, 0];
  const CAPO = {
    // 0-4: l'altro finora sembra un complice. 5-8: non lo è. 9: complice, lo tradisce sempre.
    // 10-11: estraneo, due cooperazioni. 12-13: da qui in poi Tit for Tat.
    s0: 0,
    p: [...MANO_CAPO, ...MANO_CAPO.slice(1), 0, 1, 1, 1, 0],
    poi(s, io, tu) {
      if (s === 9) return 9;
      if (s === 10) return 11;
      if (s > 10) return tu ? 12 : 13;
      const k = s < 5 ? s : s - 4, ok = s < 5 && tu === MANO_COMPLICE[k];
      return k === 4 ? (ok ? 9 : 10) : (ok ? k + 1 : k + 5);
    }
  };
  const COMPLICE = {
    // 4k + chi: k mosse già fatte, chi = 1 può essere il capo, 2 un complice, 3 entrambi, 0 nessuno dei due.
    // 20: uno della squadra, coopera sempre. 21: estraneo, tradisce sempre.
    s0: 3,
    p: [...MANO_COMPLICE.flatMap(m => [m, m, m, m]), 1, 0],
    poi(s, io, tu) {
      if (s > 19) return s;
      const k = s >> 2;
      const chi = (s & 1 && tu === MANO_CAPO[k] ? 1 : 0) + (s & 2 && tu === MANO_COMPLICE[k] ? 2 : 0);
      return k < 4 ? 4 * (k + 1) + chi : chi ? 20 : 21;
    }
  };

  /* ------------------------------------------------------------------ il motore */
  const conErrore = (p, e) => p * (1 - e) + (1 - p) * e;

  // Punteggi attesi per turno: si segue la probabilità di ogni coppia di stati, un turno dopo l'altro.
  function attesi(A, B, turni, e) {
    const nA = A.p.length, nB = B.p.length;
    let d = new Float64Array(nA * nB), a = 0, b = 0;
    d[A.s0 * nB + B.s0] = 1;
    for (let t = 0; t < turni; t++) {
      const dopo = new Float64Array(nA * nB);
      for (let i = 0; i < nA; i++) for (let j = 0; j < nB; j++) {
        const w = d[i * nB + j];
        if (!w) continue;
        const pa = conErrore(A.p[i], e), pb = conErrore(B.p[j], e);
        for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) {
          const q = w * (x ? pa : 1 - pa) * (y ? pb : 1 - pb);
          if (!q) continue;
          a += q * punti(x, y);
          b += q * punti(y, x);
          dopo[A.poi(i, x, y) * nB + B.poi(j, y, x)] += q;
        }
      }
      d = dopo;
    }
    return [a / turni, b / turni];
  }

  function matrice(automi, turni, e) {
    const M = automi.map(() => []);
    for (let i = 0; i < automi.length; i++)
      for (let j = i; j < automi.length; j++) [M[i][j], M[j][i]] = attesi(automi[i], automi[j], turni, e);
    return M;
  }

  // Una partita vera, con i suoi errori. Stesso seme, stessa partita.
  function partita(A, B, turni, e, seme) {
    const caso = () => {
      seme = (seme + 0x6D2B79F5) | 0;
      let t = Math.imul(seme ^ (seme >>> 15), 1 | seme);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const mosse = [];
    let sa = A.s0, sb = B.s0, a = 0, b = 0;
    for (let t = 0; t < turni; t++) {
      let x = caso() < A.p[sa] ? 1 : 0, y = caso() < B.p[sb] ? 1 : 0;
      const ex = caso() < e, ey = caso() < e;
      if (ex) x = 1 - x;
      if (ey) y = 1 - y;
      a += punti(x, y);
      b += punti(y, x);
      mosse.push([x, y, ex, ey]);
      [sa, sb] = [A.poi(sa, x, y), B.poi(sb, y, x)];
    }
    return { mosse, a, b };
  }

  function classifica(ids, M) {
    return ids.map((id, i) => {
      const r = { id, punti: M[i].reduce((s, v) => s + v, 0) / ids.length, vinti: 0, pari: 0, persi: 0 };
      ids.forEach((_, j) => {
        if (j === i) return;
        const scarto = M[i][j] - M[j][i];
        r[scarto > 1e-6 ? 'vinti' : scarto < -1e-6 ? 'persi' : 'pari']++;
      });
      return r;
    }).sort((a, b) => b.punti - a.punti);
  }

  // Ogni quota si moltiplica per i propri punti divisi per la media. Sotto uno su dieci milioni ci si estingue.
  function evolvi(M, quote, generazioni) {
    const storia = [quote];
    for (let g = 0; g < generazioni; g++) {
      const x = storia[g], f = M.map(r => r.reduce((s, v, j) => s + v * x[j], 0));
      const media = x.reduce((s, v, i) => s + v * f[i], 0);
      const y = x.map((v, i) => v * f[i] / media).map(v => v < 1e-7 ? 0 : v);
      const somma = y.reduce((s, v) => s + v, 0);
      storia.push(y.map(v => v / somma));
    }
    return storia;
  }

  // Quota da cui l'invasore guadagna più dei traditori. null: non succede mai.
  function soglia([[a, b], [c, d]]) {
    if (b > d) return 0;
    if (a <= c + 1e-12) return null;
    const x = (d - b) / (a - b - c + d);
    return x > 0 && x < 1 ? x : null;
  }

  if (typeof document === 'undefined') {   // per i test con Node
    module.exports = { STRATEGIE, TUTTE, automa, CAPO, COMPLICE, attesi, matrice, partita, classifica, evolvi, soglia, copia, fissa };
    return;
  }

  /* ----------------------------------------------------------------- le figure */
  document.addEventListener('DOMContentLoaded', () => {
    const prima = document.querySelector('figure.pf');
    if (!prima) return;
    const num = (x, d = 2) => x.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
    const pct = (x, d = 0) => num(100 * x, d) + '%';
    const quota = x => x > 0 && x < 0.005 ? 'meno dello 0,5%' : pct(x);
    const colore = {}, ridisegna = [];

    function tema() {
      const css = getComputedStyle(prima);
      for (const k of ['ink', 'muted', 'grid', 'paper', 'tft', 'tf2t', 'gen', 'altre', 'tra', 'south'])
        colore[k] = css.getPropertyValue('--pf-' + k).trim();
      ridisegna.forEach(f => f());
    }

    const cursore = (id, testo, min, max, valore, passo = 1) =>
      `<label class="pf-range"><span>${testo}</span><span class="pf-value" aria-hidden="true"></span>
        <input type="range" name="${id}" aria-label="${testo}" min="${min}" max="${max}" step="${passo}" value="${valore}"></label>`;
    const elenco = (id, testo, ids, valore) =>
      `<label class="pf-select"><span>${testo}</span><select name="${id}">${ids.map(k =>
        `<option value="${k}"${k === valore ? ' selected' : ''}>${nome(k)}</option>`).join('')}</select></label>`;

    function pannello(id, controlli, formati, aggiorna) {
      const root = document.getElementById('pf-' + id);
      if (!root) return null;
      const trova = s => root.querySelector(s);
      trova('.pf-controls').innerHTML = controlli;
      const ui = {
        root, trova, seme: 0, grafico: null,
        esito: voci => {
          trova('.pf-results').innerHTML = voci.map(([testo, valore, nota]) =>
            `<div><span>${testo}</span><strong>${valore}</strong>${nota ? `<small>${nota}</small>` : ''}</div>`).join('');
        },
        disegna: (data, options, plugins) => {
          if (ui.grafico) { ui.grafico.data = data; ui.grafico.options = options; ui.grafico.update('none'); }
          else ui.grafico = new Chart(trova('canvas'), { type: 'line', data, options, plugins });
        }
      };
      const leggi = () => {
        const v = {};
        for (const c of root.querySelectorAll('.pf-controls [name]')) {
          v[c.name] = c.type === 'range' ? c.valueAsNumber : c.type === 'checkbox' ? c.checked : c.value;
          if (c.type !== 'range') continue;
          const testo = formati[c.name](v[c.name]);
          c.previousElementSibling.textContent = testo;
          c.setAttribute('aria-valuetext', testo);
        }
        return v;
      };
      const fai = () => aggiorna(leggi(), ui);
      let inAttesa = false;   // un solo calcolo per fotogramma mentre si trascina il cursore
      trova('.pf-controls').addEventListener('input', () => {
        if (inAttesa) return;
        inAttesa = true;
        requestAnimationFrame(() => { inAttesa = false; fai(); });
      });
      const ancora = trova('.pf-again');
      if (ancora) ancora.onclick = () => { ui.seme++; fai(); };
      trova('.pf-body').hidden = false;
      trova('.pf-fallback').hidden = true;
      fai();
      ridisegna.push(fai);
      return fai;
    }

    // Chart.js nella legenda dimentica il tratteggio delle linee
    const tratteggi = g => Chart.defaults.plugins.legend.labels.generateLabels(g)
      .map(v => ({ ...v, lineDash: g.data.datasets[v.datasetIndex].borderDash || [] }));

    function opzioni(x, y, tooltip, legenda = true) {
      const { ink, muted, grid, paper } = colore;
      return {
        animation: false, responsive: true, maintainAspectRatio: false, locale: 'it-IT',
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { type: 'linear', border: { color: grid }, grid: { color: grid }, ...x,
            ticks: { color: muted, maxRotation: 0, autoSkipPadding: 14, ...(x.ticks || {}) },
            title: { display: true, color: muted, text: x.testo } },
          y: { border: { display: false }, grid: { color: grid }, ...y,
            ticks: { color: muted, ...(y.ticks || {}) }, title: { display: true, color: muted, text: y.testo } }
        },
        plugins: {
          legend: { display: !!legenda, position: 'bottom', onClick: null,
            labels: { color: ink, padding: 14, ...(legenda === 'aree' ? { boxWidth: 14, boxHeight: 8 }
              : { usePointStyle: true, pointStyle: 'line', pointStyleWidth: 26, generateLabels: tratteggi }) } },
          tooltip: { backgroundColor: ink, titleColor: paper, bodyColor: paper, boxPadding: 4, ...tooltip }
        }
      };
    }
    const linea = (label, data, color, altro = {}) => ({ label, data, borderColor: color, backgroundColor: color,
      borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 4, ...altro });
    const generazioni = { title: ([p]) => 'generazione ' + p.parsed.x, label: p => p.dataset.label + ' ' + pct(p.parsed.y, 1) };

    // testo con alone del colore della carta, leggibile sopra le linee
    function etichetta(ctx, testo, x, y, color, align = 'left') {
      ctx.save();
      ctx.font = '600 12px system-ui, sans-serif';
      ctx.textAlign = align; ctx.textBaseline = 'middle';
      ctx.lineWidth = 4; ctx.strokeStyle = colore.paper; ctx.strokeText(testo, x, y);
      ctx.fillStyle = color; ctx.fillText(testo, x, y);
      ctx.restore();
    }

    /* ------------------------------------------------------ partita (due volte) */
    function strisce(canvas, mosse) {
      const L = canvas.parentElement.clientWidth;
      if (!L) return;
      const perFascia = L < 480 ? 25 : 50, passo = L / perFascia, lato = passo * 0.84, fascia = passo * 2.75;
      const H = Math.ceil(mosse.length / perFascia) * fascia - passo * 0.75, zoom = window.devicePixelRatio || 1;
      canvas.width = Math.round(L * zoom); canvas.height = Math.round(H * zoom); canvas.style.height = H + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(zoom, 0, 0, zoom, 0, 0);
      ctx.clearRect(0, 0, L, H);
      mosse.forEach((m, t) => {
        const x = (t % perFascia) * passo, y0 = Math.floor(t / perFascia) * fascia;
        for (let r = 0; r < 2; r++) {
          const y = y0 + r * passo;
          ctx.globalAlpha = m[r] ? 0.32 : 1;
          ctx.fillStyle = m[r] ? colore.tf2t : colore.tra;
          ctx.fillRect(x, y, lato, lato);
          ctx.globalAlpha = 1;
          if (!m[r + 2]) continue;
          ctx.fillStyle = m[r] ? colore.ink : colore.paper;
          ctx.beginPath(); ctx.arc(x + lato / 2, y + lato / 2, lato * 0.2, 0, 7); ctx.fill();
        }
      });
    }

    function figuraPartita(id, a, b, errori, seme) {
      const fai = pannello(id,
        elenco('a', 'Primo giocatore (sopra)', TUTTE, a) + elenco('b', 'Secondo giocatore (sotto)', TUTTE, b) +
        cursore('errori', 'Mosse sbagliate', 0, 10, errori) + '<button type="button" class="pf-again">Rigioca</button>',
        { errori: x => x + '%' },
        (v, ui) => {
          const p = partita(automa(v.a), automa(v.b), TURNI, v.errori / 100, seme + ui.seme * 7919);
          strisce(ui.trova('canvas'), p.mosse);
          // senza errori e senza monete in gioco la partita è sempre la stessa: il pulsante si spegne
          ui.trova('.pf-again').disabled = !v.errori && ![v.a, v.b].some(k => automa(k).p.some(q => q > 0 && q < 1));
          ui.trova('canvas').setAttribute('aria-label',
            `${nome(v.a)} contro ${nome(v.b)}, ${TURNI} turni: ${p.a} a ${p.b}`);
          ui.esito([
            ['Primo giocatore', p.a + ' punti', nome(v.a)],
            ['Secondo giocatore', p.b + ' punti', nome(v.b)],
            ['Duello', p.a === p.b ? 'Pari' : 'Vince il ' + (p.a > p.b ? 'primo' : 'secondo'),
              p.a === p.b ? '' : 'di ' + Math.abs(p.a - p.b) + ' punti'],
            ['Punti in due', (p.a + p.b).toLocaleString('it-IT'), 'su ' + (6 * TURNI).toLocaleString('it-IT') + ' possibili']
          ]);
        });
      if (fai && window.ResizeObserver) {
        const tela = document.querySelector(`#pf-${id} .pf-moves`);
        let larga = tela.clientWidth;
        new ResizeObserver(() => { if (tela.clientWidth !== larga) { larga = tela.clientWidth; fai(); } }).observe(tela);
      }
    }

    /* ------------------------------------------------------------------- torneo */
    const figuraTorneo = () => pannello('torneo',
      cursore('errori', 'Mosse sbagliate', 0, 20, 0) + cursore('turni', 'Turni per partita', 10, 400, TURNI, 10),
      { errori: x => x + '%', turni: x => String(x) },
      (v, ui) => {
        const righe = classifica(TUTTE, matrice(TUTTE.map(automa), v.turni, v.errori / 100));
        ui.trova('.pf-table').innerHTML =
          '<table><thead><tr><th></th><th>Strategia</th><th>Punti a&nbsp;turno</th><th>Duelli vinti</th><th>pari</th><th>persi</th></tr></thead><tbody>' +
          righe.map((r, i) => `<tr${r.id === 'tft' ? ' class="tft"' : ''}><td>${i + 1}</td><td>${nome(r.id)}</td><td>${num(r.punti)}</td><td>${r.vinti}</td><td>${r.pari}</td><td>${r.persi}</td></tr>`).join('') +
          '</tbody></table>';
        const vinti = r => r.reduce((s, x) => s + x.vinti, 0), posto = id => righe.findIndex(r => r.id === id) + 1;
        const tradisce = righe.find(r => r.id === 'alld');
        ui.esito([
          ['Tit for Tat', posto('tft') + '° posto'],
          ['Sempre Tradisce', posto('alld') + '° posto', 'duelli vinti: ' + tradisce.vinti + ' su 10'],
          ['Prime sei', vinti(righe.slice(0, 6)) + (vinti(righe.slice(0, 6)) === 1 ? ' duello vinto' : ' duelli vinti')],
          ['Ultime quattro', vinti(righe.slice(-4)) + ' duelli vinti', 'su ' + vinti(righe) + ' in tutto']
        ]);
      });

    /* --------------------------------------------------------------------- dose */
    function figuraDose() {
      const G = Array.from({ length: 61 }, (_, i) => i / 100);
      let curve = null, segni = {};
      pannello('dose',
        cursore('dose', 'Tradimenti perdonati', 0, 60, 10) + cursore('errori', 'Mosse sbagliate', 1, 10, 5),
        { dose: x => x + '%', errori: x => x + '%' },
        (v, ui) => {
          const e = v.errori / 100;
          if (!curve || curve.e !== e) {
            curve = { e, bene: G.map(g => attesi(copia(0, g), copia(0, g), TURNI, e)[0]),
              male: G.map(g => attesi(copia(0, g), automa('alld'), TURNI, e)[1]) };
            const k = G.findIndex((_, i) => curve.male[i] > curve.bene[i]);
            const f = (curve.bene[k - 1] - curve.male[k - 1]) /
              (curve.bene[k - 1] - curve.male[k - 1] + curve.male[k] - curve.bene[k]);
            curve.incrocio = [k - 1 + f, curve.bene[k - 1] + f * (curve.bene[k] - curve.bene[k - 1])];
          }
          segni = { dose: v.dose, bene: curve.bene[v.dose], male: curve.male[v.dose], incrocio: curve.incrocio };
          const netto = 2 - 3 * (1 - v.dose / 100);
          ui.esito([
            ['Tra generosi', num(segni.bene), 'punti a turno'],
            ['Un traditore tra loro', num(segni.male), 'punti a turno'],
            ['Un tradimento isolato', (netto > 0 ? '+' : '−') + num(Math.abs(netto)) + ' punti', netto > 0 ? 'conviene' : 'non conviene'],
            ['Tradire sempre conviene', 'oltre il ' + num(curve.incrocio[0], 0) + '%', 'di tradimenti perdonati']
          ]);
          ui.disegna({ datasets: [
            linea('Tra generosi (beneficio)', G.map((g, i) => ({ x: i, y: curve.bene[i] })), colore.tf2t),
            linea('Un traditore in mezzo a loro (tossicità)', G.map((g, i) => ({ x: i, y: curve.male[i] })), colore.tra)
          ] }, opzioni(
            { min: 0, max: 60, testo: 'tradimenti perdonati', ticks: { stepSize: 10, callback: x => x + '%' } },
            { min: 1, max: 4, testo: 'punti a turno', ticks: { stepSize: 0.5 } },
            { callbacks: { title: ([p]) => 'dose ' + p.parsed.x + '%', label: p => p.dataset.label.split(' (')[0] + ': ' + num(p.parsed.y) } }),
          [{ id: 'segni', afterDatasetsDraw({ ctx, chartArea: r, scales: { x, y } }) {
            const verticale = (vx, tratti) => {
              ctx.save(); ctx.setLineDash(tratti); ctx.strokeStyle = colore.muted; ctx.lineWidth = 1.2;
              ctx.beginPath(); ctx.moveTo(x.getPixelForValue(vx), r.top); ctx.lineTo(x.getPixelForValue(vx), r.bottom); ctx.stroke(); ctx.restore();
            };
            const punto = (vx, vy, color, pieno) => {
              ctx.save(); ctx.beginPath(); ctx.arc(x.getPixelForValue(vx), y.getPixelForValue(vy), 6, 0, 7);
              ctx.fillStyle = pieno ? color : colore.paper; ctx.fill();
              ctx.lineWidth = 2; ctx.strokeStyle = pieno ? colore.paper : color; ctx.stroke(); ctx.restore();
            };
            verticale(100 / 3, [5, 4]);
            etichetta(ctx, 'uno su tre', x.getPixelForValue(100 / 3) + 6, r.bottom - 12, colore.muted);
            verticale(segni.dose, []);
            punto(segni.incrocio[0], segni.incrocio[1], colore.ink, false);
            punto(segni.dose, segni.bene, colore.tf2t, true);
            punto(segni.dose, segni.male, colore.tra, true);
          } }]);
        });
    }

    /* ------------------------------------------------------------------- soglia */
    function figuraSoglia() {
      const Q = [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 17, 18, 20, 25, 30, 40, 50];
      const GEN = 500;
      pannello('soglia',
        elenco('chi', 'Invasore', ['tft', 'grim', 'tf2t', 'gtft', 'zdg', 'pav', 'allc'], 'tft') +
        cursore('inizio', 'Quanti all’inizio', 0, Q.length - 1, 4) +
        cursore('turni', 'Turni per partita', 10, 400, TURNI, 10),
        { inizio: i => num(Q[i], Q[i] < 1 ? 2 : Q[i] % 1 ? 1 : 0) + '%', turni: x => String(x) },
        (v, ui) => {
          const M = matrice([automa(v.chi), automa('alld')], v.turni, 0), s = soglia(M), q = Q[v.inizio] / 100;
          const storia = evolvi(M, [q, 1 - q], GEN).map(x => x[0]), fine = storia[GEN];
          const meta = storia.findIndex(x => x > 0.5);
          ui.esito([
            ['Quota minima', s === null ? 'nessuna' : pct(s, s < 0.01 ? 2 : 1), s === null ? 'non ci riesce mai' : 'uno su ' + num(1 / s, 0)],
            ['Partono in', 'uno su ' + num(1 / q, 0), num(100 * q, q < 0.01 ? 2 : 1) + '%'],
            ['Come va a finire', fine > 0.5 ? 'Conquistano' : s !== null && q > s ? 'Crescono' : 'Si estinguono',
              fine > 0.5 ? '' : s !== null && q > s ? 'ma lentamente' : ''],
            ['Sono la metà', meta < 0 ? 'mai' : 'generazione ' + meta, meta < 0 ? 'in ' + GEN + ' generazioni' : '']
          ]);
          ui.disegna({ datasets: [linea(nome(v.chi), storia.map((y, g) => ({ x: g, y })), colore.tft,
            { fill: 'origin', backgroundColor: colore.tft + '26' })] },
          opzioni({ min: 0, max: GEN, testo: 'generazioni', ticks: { stepSize: 100 } },
            { min: 0, max: 1, testo: 'quota di ' + nome(v.chi), ticks: { stepSize: 0.25, callback: y => pct(y) } },
            { displayColors: false, callbacks: { ...generazioni, label: p => nome(v.chi) + ' ' + pct(p.parsed.y, 2) } }, false));
        });
    }

    /* ------------------------------------------------------------------ innesco */
    const figuraInnesco = () => pannello('innesco',
      cursore('traditori', 'Traditori all’inizio', 60, 95, 85) + cursore('errori', 'Mosse sbagliate', 0, 10, 5) +
      '<label class="pf-check"><input type="checkbox" name="senza"> Togli il Tit for Tat</label>',
      { traditori: x => x + '%', errori: x => x + '%' },
      (v, ui) => {
        const GEN = 250, ids = TUTTE.filter(id => !(v.senza && id === 'tft')), q = v.traditori / 100;
        const M = matrice(ids.map(automa), TURNI, v.errori / 100);
        const storia = evolvi(M, ids.map(id => id === 'alld' ? q : (1 - q) / (ids.length - 1)), GEN);
        const somma = scelte => storia.map(x => ids.reduce((s, id, i) => s + (scelte.includes(id) ? x[i] : 0), 0));
        const tft = somma(['tft']), tra = somma(['alld']);
        const fasce = [
          ['Tit for Tat', tft, colore.tft], ['Tit for Two Tats', somma(['tf2t']), colore.tf2t],
          ['Generose', somma(['gtft', 'zdg']), colore.gen],
          ['Altre', somma(['grim', 'pav', 'stft', 'rand', 'allc', 'zde']), colore.altre],
          ['Sempre Tradisce', tra, colore.tra]
        ].filter(f => !(v.senza && f[0] === 'Tit for Tat'));
        const massimo = Math.max(...tft), quando = tft.indexOf(massimo);
        const prima = ids.map((id, i) => [id, storia[GEN][i]]).sort((a, b) => b[1] - a[1])[0];
        ui.esito([
          ['Traditori alla fine', quota(tra[GEN]), tra[GEN] < 0.5 ? 'sotto la metà dalla generazione ' + tra.findIndex(x => x < 0.5) : ''],
          ['Tit for Tat al massimo', v.senza ? 'assente' : quota(massimo), v.senza ? '' : 'generazione ' + quando],
          ['Tit for Tat alla fine', v.senza ? 'assente' : quota(tft[GEN])],
          ['In testa alla fine', nome(prima[0]), quota(prima[1])]
        ]);
        const o = opzioni({ min: 0, max: GEN, testo: 'generazioni', ticks: { stepSize: 50 } },
          { min: 0, max: 1, stacked: true, testo: 'quota della popolazione', ticks: { stepSize: 0.25, callback: y => pct(y) } },
          { callbacks: { ...generazioni, label: p => p.dataset.label + ' ' + pct(p.raw.y, 1) } }, 'aree');
        ui.disegna({ datasets: fasce.map(([testo, serie, color], i) => ({ label: testo, data: serie.map((y, g) => ({ x: g, y })),
          borderColor: colore.paper, borderWidth: 1.5, backgroundColor: color, fill: i ? '-1' : 'origin', pointRadius: 0, pointHoverRadius: 0 })) }, o);
      });

    /* ----------------------------------------------------------------- complici */
    function figuraComplici() {
      const tipi = [...TUTTE.map(automa), CAPO, COMPLICE], n = TUTTE.length, M = matrice(tipi, TURNI, 0), GEN = 60;
      pannello('complici', cursore('quanti', 'Complici', 0, 10, 3), { quanti: x => String(x) }, (v, ui) => {
        const copie = tipi.map((_, i) => i === n + 1 ? v.quanti : 1), totale = n + 1 + v.quanti;
        const media = M.map(r => r.reduce((s, x, j) => s + x * copie[j], 0) / totale);
        const posto = i => 1 + media.reduce((s, x, j) => s + (x > media[i] + 1e-9 ? copie[j] : 0), 0);
        const storia = evolvi(M, copie.map(c => c / totale), GEN), capo = storia.map(x => x[n]), complici = storia.map(x => x[n + 1]);
        const primo = posto(n + 1), fuori = complici.findIndex(x => x < 0.01), massimo = Math.max(...capo);
        ui.esito([
          ['Il capo, nel torneo', posto(n) + '° posto', 'su ' + totale],
          ['I complici, nel torneo', !v.quanti ? 'nessuno' : v.quanti === 1 ? primo + '° posto' : 'dal ' + primo + '° al ' + (primo + v.quanti - 1) + '°'],
          ['Il capo, al massimo', quota(massimo), 'generazione ' + capo.indexOf(massimo)],
          ['Complici sotto l’1%', !v.quanti ? 'nessuno' : 'generazione ' + fuori]
        ]);
        ui.disegna({ datasets: [
          linea('Il capo', capo.map((y, g) => ({ x: g, y })), colore.south),
          linea('I complici', complici.map((y, g) => ({ x: g, y })), colore.south, { borderDash: [6, 4], borderWidth: 2 }),
          linea('Tit for Tat', storia.map((x, g) => ({ x: g, y: x[0] })), colore.tft, { borderWidth: 2 })
        ] }, opzioni({ min: 0, max: GEN, testo: 'generazioni', ticks: { stepSize: 10 } },
          { min: 0, suggestedMax: 0.4, testo: 'quota della popolazione', ticks: { callback: y => pct(y) } },
          { callbacks: generazioni }));
      });
    }

    tema();
    figuraPartita('partita', 'tft', 'alld', 0, 1);
    figuraTorneo();
    figuraPartita('eco', 'tft', 'tft', 2, 217);
    if (window.Chart) { figuraDose(); figuraSoglia(); figuraInnesco(); figuraComplici(); }
    new MutationObserver(tema).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', tema);
  });
})();
</script>
{% endraw %}
