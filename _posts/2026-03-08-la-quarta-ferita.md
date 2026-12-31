---
layout: post
title: "La quarta ferita narcisistica"
seo_title: "Reti neurali e pensiero: la quarta ferita narcisistica spiegata"
date: 2026-03-08
categories: [filosofia, tecnologia]
tags: [AI, reti neurali, filosofia, complessità]
description: "Da Copernico all'AI"
seo_description: "Che cosa fa una rete neurale quando impara? Moltiplicazioni, somme e una regola per aggiustarsi. Nella simulazione impara a colpire un bersaglio."
pixel_icon: "neural_network.png"
smooth_image: true
lang: it
ref: fourth-wound
redirect_from:
  - /filosofia/coding/2026/03/08/la-quarta-ferita.html
image:
  path: /assets/social/la-quarta-ferita.png
  width: 1200
  height: 630
---

In principio fu Copernico, almeno nel [racconto che ne fa Freud nel 1917](https://www.freudedition.net/werke/eine-schwierigkeit-der-psychoanalyse/druckschrift). La Terra aveva perso il suo posto al centro dell’universo. Poi venne Darwin, a spiegarci che non siamo creature speciali, a immagine e somiglianza di un essere superiore — abbiamo solo casualmente preso un ramo evolutivo diverso. Poi toccò a Freud spiegarci che abbiamo un inconscio molto ingombrante e che non siamo padroni a casa nostra.

Ora tocca all'AI spiegarci che la capacità di pensare non ha nulla di mistico, di speciale, di insondabile. L'idea che avanzate capacità cognitive si possano raggiungere solo tramite una struttura imperscrutabile e incredibilmente complessa appare ormai datata. In [una versione del test di Turing](https://arxiv.org/abs/2503.23674), dopo cinque minuti di conversazione, i giudici hanno identificato GPT-4.5 come l’interlocutore umano nel 73% dei casi quando al modello era stato chiesto di interpretare un personaggio. Il risultato dipende dal protocollo. Sul significato di «pensare» la partita resta aperta.

Tre ferite narcisistiche — cosmologica, biologica, psicologica — e ora una quarta: **quella cognitiva**.

---
<br>
Ma se dico "una rete neurale impara", cosa sta succedendo davvero? Per rispondere dovremmo prima definire cosa significhi imparare o pensare. Un compito decisamente oltre la mia portata.
Però vorrei almeno capire che cosa ci sia a livello base, pratico, di una AI.
Da quanto ho capito nient'altro che moltiplicazioni, somme, e una regola per aggiustarsi. Questa semplicità è incredibilmente affascinante alla luce di tutto quello che abbiamo visto prima e dei risultati prodotti.

## Simulazione

Una rete neurale che impara a sparare un proiettile verso un bersaglio.

<style>
    #nn-sim {
        font-family: 'Inter', 'Segoe UI', sans-serif;
        background-color: #121212;
        color: #e0e0e0;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 30px 0;
        border-radius: 12px;
        margin: 30px 0;
    }
    #nn-sim * { box-sizing: border-box; }

    #nn-sim .nn-main-container {
        display: flex;
        background: #1e1e1e;
        border-radius: 12px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.5);
        overflow: hidden;
        margin-bottom: 25px;
        border: 1px solid #333;
    }
    #nn-sim .nn-panel {
        position: relative;
        width: 400px;
        height: 400px;
        background-color: #1e1e1e;
        background-image:
            linear-gradient(#2a2a2a 1px, transparent 1px),
            linear-gradient(90deg, #2a2a2a 1px, transparent 1px);
        background-size: 10px 10px;
    }
    #nn-sim .nn-panel-left {
        border-right: 1px solid #333;
        background-color: #181818;
    }
    #nn-sim canvas { display: block; width: 100%; height: 100%; }

    #nn-sim .nn-loss-display {
        position: absolute; top: 20px; right: 20px;
        font-family: 'Consolas', 'Monaco', monospace;
        font-size: 16px; font-weight: 600; color: #4fc3f7;
        background: rgba(30,30,30,0.9); padding: 4px 8px;
        border-radius: 4px; border: 1px solid #444;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3); line-height: 1.5;
    }
    #nn-sim .nn-epoch-display {
        position: absolute; top: 20px; left: 20px;
        font-family: 'Consolas', 'Monaco', monospace;
        font-size: 14px; font-weight: 600; color: #aaa;
        background: rgba(30,30,30,0.9); padding: 4px 8px;
        border-radius: 4px; border: 1px solid #444;
    }
    #nn-sim .nn-status-indicator {
        position: absolute; bottom: 15px; right: 15px;
        font-size: 13px; font-weight: 600; text-transform: uppercase;
        letter-spacing: 0.5px; padding: 4px 10px; border-radius: 20px;
        background: rgba(30,30,30,0.95); color: #eee;
        box-shadow: 0 2px 8px rgba(0,0,0,0.4); border: 1px solid #333;
    }
    #nn-sim .nn-method-badge {
        position: absolute; top: 15px; left: 15px;
        font-size: 10px; font-weight: 700; text-transform: uppercase;
        letter-spacing: 1px; padding: 3px 8px; border-radius: 4px;
        transition: all 0.3s; z-index: 2;
    }
    #nn-sim .nn-method-badge.backprop {
        background: rgba(76,175,80,0.15); color: #66bb6a; border: 1px solid #66bb6a;
    }
    #nn-sim .nn-method-badge.evolution {
        background: rgba(255,152,0,0.15); color: #ffa726; border: 1px solid #ffa726;
    }

    #nn-sim .nn-controls {
        background: #1e1e1e; padding: 25px; border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        display: flex; flex-direction: column; gap: 20px;
        align-items: center; max-width: 850px; width: 90%;
        border: 1px solid #333;
    }
    #nn-sim .nn-toggle-row {
        display: flex; align-items: center; gap: 14px;
        padding-bottom: 18px; border-bottom: 1px solid #333;
        width: 100%; justify-content: center; flex-wrap: wrap;
    }
    #nn-sim .nn-toggle-group { display: flex; align-items: center; gap: 10px; }
    #nn-sim .nn-toggle-separator { width: 1px; height: 28px; background: #444; margin: 0 10px; }

    #nn-sim .nn-toggle-label {
        font-size: 13px; font-weight: 600; text-transform: uppercase;
        letter-spacing: 0.5px; transition: color 0.3s; cursor: pointer; user-select: none;
    }
    #nn-sim .nn-toggle-label.active-evo { color: #ffa726; }
    #nn-sim .nn-toggle-label.active-bp { color: #66bb6a; }
    #nn-sim .nn-toggle-label.active-batch { color: #ce93d8; }
    #nn-sim .nn-toggle-label.inactive { color: #555; }

    #nn-sim .nn-toggle-switch {
        position: relative; width: 52px; height: 28px; cursor: pointer; display: inline-block;
    }
    #nn-sim .nn-toggle-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
    #nn-sim .nn-toggle-track {
        position: absolute; inset: 0; border-radius: 14px;
        background: #333; transition: background 0.3s; border: 1px solid #555;
    }
    #nn-sim .nn-toggle-switch input:checked + .nn-toggle-track {
        background: rgba(76,175,80,0.3); border-color: #66bb6a;
    }
    #nn-sim .nn-toggle-switch input:not(:checked) + .nn-toggle-track {
        background: rgba(255,152,0,0.2); border-color: #ffa726;
    }
    #nn-sim .nn-toggle-switch.batch-toggle input:checked + .nn-toggle-track {
        background: rgba(206,147,216,0.25); border-color: #ce93d8;
    }
    #nn-sim .nn-toggle-switch.batch-toggle input:not(:checked) + .nn-toggle-track {
        background: #2a2a2a; border-color: #555;
    }
    #nn-sim .nn-toggle-thumb {
        position: absolute; top: 3px; left: 3px; width: 22px; height: 22px;
        border-radius: 50%; background: #ffa726; transition: all 0.3s;
        box-shadow: 0 0 8px rgba(255,152,0,0.4);
    }
    #nn-sim .nn-toggle-switch input:checked ~ .nn-toggle-thumb {
        left: 27px; background: #66bb6a; box-shadow: 0 0 8px rgba(76,175,80,0.5);
    }
    #nn-sim .nn-toggle-switch.batch-toggle .nn-toggle-thumb { background: #555; box-shadow: none; }
    #nn-sim .nn-toggle-switch.batch-toggle input:checked ~ .nn-toggle-thumb {
        left: 27px; background: #ce93d8; box-shadow: 0 0 8px rgba(206,147,216,0.5);
    }

    #nn-sim .nn-sliders-row {
        display: flex; gap: 30px; width: 100%; justify-content: center;
        padding-bottom: 20px; border-bottom: 1px solid #333; flex-wrap: wrap;
    }
    #nn-sim .nn-speed-control {
        display: flex; flex-direction: column; align-items: center;
        gap: 8px; flex: 1; max-width: 250px; min-width: 150px;
    }
    #nn-sim .nn-speed-label {
        font-size: 11px; font-weight: 600; color: #aaa;
        text-transform: uppercase; letter-spacing: 1px;
    }
    #nn-sim input[type="range"] {
        -webkit-appearance: none; width: 100%; height: 6px;
        border-radius: 5px; background: #333; outline: none;
    }
    #nn-sim input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%;
        background: #4fc3f7; cursor: pointer;
        box-shadow: 0 0 10px rgba(79,195,247,0.4); transition: transform 0.1s;
    }
    #nn-sim input[type="range"]::-webkit-slider-thumb:hover { transform: scale(1.1); }
    #nn-sim .nn-hideable { transition: opacity 0.3s; }
    #nn-sim .nn-hideable.hidden { opacity: 0.25; pointer-events: none; }

    #nn-sim .nn-structure-editor {
        display: flex; align-items: flex-start; gap: 12px;
        overflow-x: auto; padding: 10px 5px; width: 100%; justify-content: center;
    }
    #nn-sim .nn-layer-column {
        display: flex; flex-direction: column; align-items: center;
        background: #252525; border: 1px solid #333; border-radius: 8px;
        padding: 12px; min-width: 65px; box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        transition: transform 0.2s;
    }
    #nn-sim .nn-layer-column:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0,0,0,0.3); border-color: #555; }
    #nn-sim .nn-layer-column.input-layer { border-top: 4px solid #32CD32; }
    #nn-sim .nn-layer-column.hidden-layer { border-top: 4px solid #FFD700; }
    #nn-sim .nn-layer-column.output-layer { border-top: 4px solid #a0a0a0; }
    #nn-sim .nn-layer-title {
        font-size: 9px; text-transform: uppercase; font-weight: 700;
        margin-bottom: 8px; color: #888; letter-spacing: 0.5px;
    }
    #nn-sim .nn-neuron-count { font-size: 22px; font-weight: 800; color: #eee; margin: 8px 0; }
    #nn-sim .nn-btn-circle {
        width: 26px; height: 26px; border-radius: 50%; border: none;
        background: #333; color: #ccc; font-weight: bold; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        margin: 3px 0; transition: all 0.2s; font-size: 14px; line-height: 1;
    }
    #nn-sim .nn-btn-circle:hover { background: #eee; color: #111; }
    #nn-sim .nn-btn-circle:disabled { opacity: 0.3; cursor: not-allowed; background: #222; color: #555; }
    #nn-sim .nn-btn-remove-layer {
        margin-top: 10px; background: transparent; color: #ff6b6b;
        font-size: 14px; padding: 4px; border-radius: 4px;
        border: 1px solid transparent; cursor: pointer; transition: all 0.2s;
    }
    #nn-sim .nn-btn-remove-layer:hover { background: rgba(255,107,107,0.1); border-color: #ff6b6b; }
    #nn-sim .nn-btn-add-layer {
        height: 110px; width: 45px; border: 2px dashed #444;
        background: transparent; color: #444; font-size: 28px;
        cursor: pointer; border-radius: 8px; margin-top: 12px;
        display: flex; align-items: center; justify-content: center;
        transition: all 0.2s;
    }
    #nn-sim .nn-btn-add-layer:hover { border-color: #666; color: #666; background: #252525; transform: scale(1.02); }
    #nn-sim .nn-btn-reset {
        padding: 8px 20px; border: 1px solid #ff6b6b; background: transparent;
        color: #ff6b6b; font-size: 13px; font-weight: 600; letter-spacing: 0.5px;
        text-transform: uppercase; border-radius: 6px; cursor: pointer; transition: all 0.2s;
    }
    #nn-sim .nn-btn-reset:hover { background: rgba(255,107,107,0.15); transform: scale(1.03); }

    @media (max-width: 860px) {
        #nn-sim .nn-main-container { flex-direction: column; width: 100%; }
        #nn-sim .nn-panel { width: 100%; height: auto; aspect-ratio: 1; }
        #nn-sim .nn-panel-left { border-right: none; border-bottom: 1px solid #333; }
        #nn-sim canvas { width: 100%; height: 100%; }
        #nn-sim .nn-method-badge { top: 8px; left: 8px; letter-spacing: 0.5px; }
        #nn-sim .nn-controls { width: 100%; }
    }
</style>
<div id="nn-sim">
    <div class="nn-main-container">
        <div class="nn-panel nn-panel-left">
            <div id="nnMethodBadge" class="nn-method-badge backprop">Backprop</div>
            <canvas id="nnNetworkCanvas" width="400" height="400"></canvas>
        </div>
        <div class="nn-panel">
            <div id="nnLossText" class="nn-loss-display">ERROR: ...</div>
            <div id="nnEpochText" class="nn-epoch-display">epoch: 0</div>
            <div id="nnStatusText" class="nn-status-indicator">In Apprendimento...</div>
            <canvas id="nnSimCanvas" width="400" height="400"></canvas>
        </div>
    </div>
    <div class="nn-controls">
        <div class="nn-toggle-row">
            <div class="nn-toggle-group">
                <span id="nnLabelEvo" class="nn-toggle-label inactive">Evoluzione</span>
                <label class="nn-toggle-switch">
                    <input type="checkbox" id="nnMethodToggle" aria-labelledby="nnLabelBp" checked>
                    <div class="nn-toggle-track"></div>
                    <div class="nn-toggle-thumb"></div>
                </label>
                <span id="nnLabelBp" class="nn-toggle-label active-bp">Backprop</span>
            </div>
            <div class="nn-toggle-separator"></div>
            <div class="nn-toggle-group">
                <span id="nnLabelSingle" class="nn-toggle-label inactive">Single</span>
                <label class="nn-toggle-switch batch-toggle">
                    <input type="checkbox" id="nnBatchToggle" aria-labelledby="nnLabelBatch">
                    <div class="nn-toggle-track"></div>
                    <div class="nn-toggle-thumb"></div>
                </label>
                <span id="nnLabelBatch" class="nn-toggle-label inactive">Mini-Batch</span>
            </div>
        </div>
        <div class="nn-sliders-row">
            <div class="nn-speed-control">
                <label class="nn-speed-label" for="nnSpeedRange">Velocità: <span id="nnSpeedVal" style="color:#4fc3f7">5</span>x</label>
                <input type="range" id="nnSpeedRange" min="0.25" max="200" step="0.25" value="5">
            </div>
            <div class="nn-speed-control nn-hideable" id="nnLrControlBox">
                <label class="nn-speed-label" for="nnLrRange">Learning Rate: <span id="nnLrVal" style="color:#4fc3f7">0.005</span></label>
                <input type="range" id="nnLrRange" min="-4" max="-0.5" step="0.1" value="-2.3">
            </div>
            <div class="nn-speed-control nn-hideable hidden" id="nnBatchSizeBox">
                <label class="nn-speed-label" for="nnBatchRange">Batch Size: <span id="nnBatchVal" style="color:#ce93d8">16</span></label>
                <input type="range" id="nnBatchRange" min="4" max="64" step="4" value="16">
            </div>
        </div>
        <div id="nnStructureEditor" class="nn-structure-editor"></div>
        <button class="nn-btn-reset" id="nnResetBtn">&#x27F2; Reset</button>
    </div>
</div>
{% include neural-simulator.html %}

*Clicca sul pannello destro per spostare il bersaglio. In modalità mini-batch, il click diventa un "test" — la rete continua ad allenarsi su target casuali e puoi testare in tempo reale quanto ha generalizzato.*

*Rallenta la velocità a 0.25x per vedere come cambiano i pesi e lo spessore delle linee nel corso della simulazione. Lo trovo affascinante.*

## Balistica

Immaginate un cannone piazzato nell'angolo in basso a sinistra di uno schermo. Da qualche parte sul canvas c'è un bersaglio. La rete neurale deve scoprire due numeri — un angolo e una forza — tali che il proiettile, seguendo una banale parabola gravitazionale, passi il più vicino possibile al centro del target.

L'input è semplice: le coordinate (x, y) del bersaglio normalizzate. L'output sono due valori grezzi che, passati attraverso una funzione sigmoide, diventano un angolo (tra 3° e 86°) e una forza (tra 5 e 45 unità). Nessuna formula balistica è codificata nella rete. Nessuno le dice come funziona la gravità. **Deve capirlo da sola**.

## Anatomia di un neurone artificiale

Un neurone artificiale fa esattamente tre cose:

1. Prende tutti i suoi input e li moltiplica per i rispettivi **pesi** — numeri che rappresentano "quanto mi interessa questo segnale".
2. Somma tutto e aggiunge un **bias** — un offset che sposta il punto di lavoro del neurone, determinando quanto facilmente si attiva anche in assenza di segnale forte.
3. Nei livelli nascosti passa il risultato attraverso una **funzione di attivazione**, qui la tangente iperbolica, che lo comprime tra −1 e +1. Lo strato di uscita è lineare.

Ecco cosa fa concretamente un singolo neurone del primo livello nascosto della nostra rete:

>output = tanh(x × peso_x + y × peso_y + bias)

Due moltiplicazioni, due somme, una funzione. Non c'è un "ragionamento" qui, non c'è "comprensione". Eppure, quando colleghi abbastanza di questi nodi e trovi i pesi giusti, il sistema *funziona*.

## Due strategie per imparare

La simulazione implementa due approcci radicalmente diversi per trovare i pesi giusti, ed è confrontandoli che emerge qualcosa di interessante.

### L'evoluzione: tentativi alla cieca

Il primo metodo è ispirato all'evoluzione biologica. Funziona così: prendi la rete attuale, creane una copia, cambia casualmente qualche peso (mutazione), e vedi se la copia fa meglio dell'originale. Se sì, la copia diventa il nuovo campione. Se no, scartala e riprova.

Nessun calcolo, nessuna direzione. Solo generazione casuale e selezione. È esattamente il meccanismo darwiniano: variazione cieca e selezione non-cieca. Non sa *perché* un cambiamento ha funzionato — sa solo che ha funzionato.

### La backpropagation: seguire il gradiente

Il secondo metodo è la vera backpropagation, l'algoritmo che ha reso possibile il deep learning moderno. L'idea è concettualmente elegante: invece di andare alla cieca, **calcola in che direzione aggiustare ogni peso per ridurre l'errore**.

C’è un dettaglio tecnico interessante. Posso calcolare le derivate della rete in modo analitico. Per il tiro, invece, misuro la distanza dal bersaglio a ogni passo della traiettoria e prendo il minimo. Se cambio di poco l’angolo, può cambiare anche il passo che dà quel minimo. In quel punto la derivata può avere un salto.

La soluzione è un approccio ibrido: usiamo **differenze numeriche** per capire come i due output della rete (angolo e forza grezzi) influenzano la distanza dal bersaglio — perturbiamo ogni output di una quantità microscopica ε e misuriamo come cambia l'errore. Una volta ottenuti questi gradienti "esterni", li propaghiamo all'indietro **analiticamente** attraverso la rete usando la regola della catena e la derivata della tangente iperbolica: `tanh'(z) = 1 - tanh²(z)`.

Il risultato è che ogni singolo peso riceve un'istruzione precisa: "spostati di tanto in questa direzione". Non è un tentativo — è una discesa calcolata lungo la superficie dell'errore.

## Dal singolo al generale: il mini-batch

Se la rete centra sempre lo stesso bersaglio, come faccio a sapere se ha imparato qualcosa che le tornerà utile al prossimo tiro?

Attivate il mini-batch. A ogni iterazione estraggo un gruppo di bersagli casuali. Con la backpropagation calcolo i gradienti sugli stessi pesi di partenza e applico un unico aggiornamento medio. Con l’evoluzione confronto la rete e la sua copia mutata sugli stessi bersagli e tengo quella con la distanza media minore.

Ora cliccate in un punto a piacere. **PROBE** vi dice di quanto la rete lo manca. **BATCH** è la distanza media sull’ultimo gruppo. Se funziona anche sui bersagli nuovi, avete un indizio di generalizzazione.

È la differenza tra imparare a memoria le risposte di un singolo esercizio e capire il metodo generale.

---

## La quarta ferita

Torniamo al punto di partenza. Cosa c'è dentro questa rete che "impara a sparare"? Moltiplicazioni di numeri decimali, somme, tangenti iperboliche, e una regola ricorsiva per aggiustare i coefficienti. Niente di più. Eppure il sistema può *generalizzare*: impara la balistica senza che nessuno gli abbia spiegato la gravità.

Nella configurazione iniziale 2 → 4 → 4 → 2 conto 2 × 4 + 4 × 4 + 4 × 2 = **32 pesi**. Aggiungo 4 + 4 + 2 = **10 bias** e arrivo a **42 parametri**. Nei grandi modelli linguistici cambiano l’architettura e il compito, e i parametri possono essere miliardi.

E quando quel meccanismo, scalato, produce qualcosa che non sappiamo più distinguere dal pensiero umano, la domanda non è "come è possibile che una macchina pensi?" ma piuttosto: "cos'è davvero il pensiero, se bastano moltiplicazioni e somme?"

La quarta ferita narcisistica non è che le macchine ci superano. È che ci mostrano la meccanica di ciò che credevamo fosse magia.
