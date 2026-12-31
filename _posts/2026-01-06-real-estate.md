---
layout: post
title: "L'unico investimento sicuro (?)"
seo_title: "Investire nel mattone: conviene comprare casa? Analisi dati ISTAT"
date: 2026-01-11 22:00:00 +0100
categories: [finanza]
tags: [immobiliare, inflazione, dataviz, javascript]
description: "Rompo il mattone."
seo_description: "Dal 2010 al 2023 in Italia i prezzi delle case sono scesi dell'8,3%, e del 28,7% tolta l'inflazione. Il grafico con i dati ISTAT, Milano e Roma comprese."
pixel_icon: "mario.png"
smooth_image: true
lang: it
ref: real-estate
redirect_from:
  - /economia/coding/2026/01/11/real-estate.html
image:
  path: /assets/social/real-estate.png
  width: 1200
  height: 630
---

Cerco di entrare in punta di piedi in questo argomento. In Italia, la proprietà immobiliare è quasi una religione. Un credo è dogmatico per definizione e analizzare i dogmi è uno degli obiettivi qui.
<br>
<br>
Non capisco quest'idea per la quale la casa sia una cosa fondamentale, un obiettivo di vita, perché con l'affitto si "regalano soldi". Ci sono mille risorse anche molto divulgative che smontano questo mito (ad esempio **Ben Felix** ha fatto vari [video](https://www.youtube.com/watch?v=lBG-g1CKfgs) e articoli a riguardo). Era una cosa abbastanza vera negli anni '80. Quel mondo non esiste più.
<br>
<br>
Ho preso i prezzi delle abitazioni dal 2010 al 2023 e li ho confrontati con quello che potevo comprare con gli stessi soldi.

### L'Osservatorio Interattivo

Qui sotto ho integrato lo script che ho scritto.
Il grafico mostra la differenza brutale tra il **Valore Nominale** (quello che leggi sull'assegno) e il **Valore Reale** (quello che conta davvero, pulito dall'inflazione).

{% include chartjs.html %}
<link rel="stylesheet" href="/assets/css/widgets.css">

<div id="chart-container-wrapper" class="not-prose my-8 bg-gray-900 text-gray-100 rounded-xl overflow-hidden shadow-2xl border border-gray-700 font-sans">
    
    <div class="p-6 md:p-8">
        <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-white mb-1">Simulatore Mercato</h3>
            <p class="text-gray-400 text-sm">Prezzi delle abitazioni e inflazione italiana · 2010–2023 · ISTAT / Banca Mondiale</p>
        </div>

        <div class="bg-gray-800 rounded-xl border border-gray-700 p-5 mb-6">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
                <div>
                    <label for="areaSelect" class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Area Geografica</label>
                    <div class="relative text-gray-900">
                        <select id="areaSelect" class="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:ring-2 focus:ring-blue-500"></select>
                    </div>
                </div>
                <div>
                    <label for="typeSelect" class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Tipologia</label>
                    <div class="relative text-gray-900">
                        <select id="typeSelect" class="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:ring-2 focus:ring-blue-500">
                            <option value="Totale">Totale Abitazioni</option>
                            <option value="Nuove">Abitazioni Nuove</option>
                            <option value="Esistenti">Abitazioni Esistenti</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label for="baseYearSelect" class="block text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">Anno Base</label>
                    <div class="relative text-gray-900">
                        <select id="baseYearSelect" class="w-full p-2 bg-gray-700 border border-blue-500/50 rounded text-white focus:ring-2 focus:ring-blue-500">
                            <option value="2010">2010</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <div class="bg-gray-800 rounded-xl border border-gray-700 p-4 mb-6 relative" style="height: 350px;">
            <canvas id="myChart" role="img" aria-label="Indice dei prezzi nominali e reali delle abitazioni"></canvas>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div class="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <h4 class="font-bold text-blue-400 mb-1">Convergenza</h4>
                <p class="text-gray-400 text-xs" id="convergenceText">Loading...</p>
            </div>
            <div class="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <h4 class="font-bold text-purple-400 mb-1">Trend</h4>
                <p class="text-gray-400 text-xs" id="trendText">Loading...</p>
            </div>
        </div>
    </div>
</div>

{% include house-prices.html %}

### Come leggere i dati

1.  **La Linea Blu (Valore Nominale):** È il prezzo "da vetrina". È la cifra che scrivi sull'assegno. Se hai comprato casa nel 2010 a 200.000€ e oggi vale 210.000€, la linea blu ti dice che hai guadagnato. Evviva!
2.  **La Linea Rossa (Valore Reale):** Questa è la linea che conta davvero. È il valore della casa depurato dall'inflazione.

Vediamo un numero più alto e pensiamo di essere ricchi. Ma se nel frattempo il costo del pane, della benzina e delle bollette è raddoppiato...

Dal 2010 al 2023 in Italia i prezzi delle abitazioni sono scesi dell’**8,3%** in euro correnti e del **28,7%** in termini reali. Questo dice quanto potere d’acquisto conserva il prezzo di vendita. Per capire se comprare è convenuto vanno messi in conto anche gli affitti incassati o risparmiati, gli interessi, le imposte e la manutenzione.

### "Eh, ma Milano..."

<button onclick="setChartParams('Milano')" class="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ml-2 transition-all">
    👉 Vedi grafico Milano
</button>

A Milano, tra il 2010 e il 2023, i prezzi sono saliti del **23,6%**. Nello stesso periodo i prezzi al consumo in Italia sono saliti del **28,6%**. Risultato per chi guarda la linea rossa, con il 2010 a 100? Siamo a 96,1. In termini reali il totale ha perso il **3,9%**, il nuovo il **3,1%** e l’esistente il **4,1%**.

Senza considerare che un investimento si vede almeno a vent'anni di distanza. Come si fa a prevedere il mercato immobiliare di un posto, anzi di un quartiere, a vent'anni di distanza?

A Roma, nello stesso periodo, il calo reale è stato del **39,7%**. Nel Sud e nelle Isole del **25,4%**.
<button onclick="setChartParams('Roma')" class="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ml-2 transition-all">
    📉 Vedi Roma
</button>

---

### Conclusioni

Non sto dicendo che non si debba comprare casa o che non ci siano situazioni, di portafoglio o di vita, in cui sia economicamente sensato. Avere un tetto sopra la testa è una sicurezza emotiva e una bella comodità, ma non è automaticamente un "grande investimento". Anzi, *imho* non è proprio da considerarsi come un investimento: **è una spesa**.
<br>
<br>
«Ho rivenduto casa dopo dieci anni allo stesso prezzo. Almeno ci ho ripreso i miei soldi». Facciamo un esempio concreto. Nel 2023 la stessa cifra comprava il **16,7%** in meno rispetto al 2013. Poi c’è un’altra domanda, che il grafico lascia aperta. Quanto sarebbe costato vivere in affitto in quella casa per dieci anni?
<br>
<br>
_Poi ci sarebbero altre mille considerazioni da fare: l'utilità delle serie storiche per la previsione del futuro, l'idea di legarsi mani e piedi ad un solo asset..._

#### Fonti
* [ISTAT, prezzi delle abitazioni, IV trimestre 2023](https://www.istat.it/it/files/2024/03/CS-abitazioni-Q42023.pdf). Uso le medie annue dei prospetti 3, 6 e 9, in base 2015. Per le ripartizioni e le città ricavo il 2010 dalle variazioni 2023/2010 dei prospetti 7 e 10, arrotondate a un decimale. Il 2023 era provvisorio in quella pubblicazione. Le linee collegano le osservazioni disponibili. Gli anni intermedi senza un punto non sono dati osservati.
* [Banca Mondiale, prezzi al consumo in Italia](https://data.worldbank.org/indicator/FP.CPI.TOTL?locations=IT), la stessa serie dell’[articolo sull’oro]({% post_url 2026-03-25-oro %}). Moltiplico l’indice nominale per il rapporto tra i prezzi al consumo dell’anno base e quelli dell’anno considerato.
