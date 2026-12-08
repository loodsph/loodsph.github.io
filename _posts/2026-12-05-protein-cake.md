---
layout: post
title: "Debugging of a Protein Cake"
seo_title: "Tortino proteico: albumi, whey e la scienza di una mollica soffice"
date: 2026-12-05
categories: [cucina, scienza]
tags: [tortino-proteico, albumi, whey, chimica, nutrizione]
description: "Ottimizzazione nutrizionale, schiume proteiche e calorie ben spese. Esperimenti, ricetta e calcolatore interattivo."
pixel_icon: "protein-cake-pixel.png"
smooth_image: true
lang: it
ref: protein-cake
---

*Ottimizzazione nutrizionale, schiume proteiche e calorie ben spese.*

Un tortino proteico sembra una ricetta semplice finché non provi a ottimizzarlo davvero.

L'obiettivo iniziale era abbastanza preciso: massimizzare l'apporto proteico, minimizzare le calorie e ottenere qualcosa che avessi effettivamente voglia di mangiare.

Il problema è che questi tre obiettivi non coincidono necessariamente.

Albumi e proteine in polvere rendono l'ottimizzazione nutrizionale relativamente semplice. Dal punto di vista tecnologico, invece, le cose si complicano.

Troppa acqua e l'interno rimane bagnato. Troppa energia durante la miscelazione e la schiuma collassa. Troppo calore e il risultato assomiglia a una spugna di gomma.

Ho quindi iniziato a trattare la ricetta come un problema formulativo, modificando ingredienti e parametri di processo e osservando il comportamento del sistema.

## La current stable build

| Ingrediente | Quantità |
|---|---:|
| Albumi pastorizzati | 200 g |
| Whey Bulk al cioccolato | 40 g |
| Amido di mais | 10 g |
| Eritritolo | 5 g |
| Maltitolo | 10 g |
| Gocce di cioccolato fondente Perugina | 15 g |
| Succo di limone | 1 cucchiaio |

Niente farina, niente olio, niente burro e, soprattutto, niente lievito.

Il principale agente espandente è semplicemente l'aria.

Il parente più vicino è l'**angel food cake**: albumi montati con zucchero, acidificazione e una piccola componente amidacea, senza lievito chimico. La gelatinizzazione dell'amido contribuisce, insieme alle proteine, a fissare la struttura espansa. È un riferimento utile anche nella [letteratura sulla reologia dell'angel food cake](https://www.sciencedirect.com/science/article/pii/S0023643809003132). Qui, però, whey e polioli sostituiscono buona parte degli ingredienti tradizionali e le gocce introducono grassi: il principio è simile, la formulazione no.

## L'albume come materiale strutturale

L'albume è costituito per circa il 90% da acqua. La parte restante è rappresentata prevalentemente da proteine.

Uso albumi pastorizzati: il trattamento termico può modificarne le proprietà schiumogene e rendere la montata più difficile rispetto agli albumi freschi. L'effetto dipende dal trattamento e dal prodotto, e può richiedere tempi di montata diversi, come mostrano [esperimenti sugli albumi pastorizzati](https://onlinelibrary.wiley.com/doi/full/10.1002/fsn3.911). Cambiando marca, quindi, non darei per scontato di ottenere lo stesso volume con le stesse impostazioni.

Durante la montata, l'agitazione meccanica provoca il parziale dispiegamento delle proteine, che si dispongono all'interfaccia aria-acqua formando una pellicola attorno alle bolle.

Otteniamo quindi un sistema colloidale: una schiuma.

Durante la cottura avvengono contemporaneamente diversi fenomeni:

- espansione termica dell'aria;
- produzione di vapore acqueo;
- denaturazione e aggregazione delle proteine;
- progressivo consolidamento della struttura.

Il problema non è semplicemente incorporare aria.

È incorporarla, conservarla durante la preparazione e riuscire a trasformare quella struttura temporanea in qualcosa di stabile dopo la cottura.

## Una questione di pH

Prima di montare gli albumi aggiungo un cucchiaio di succo di limone.

L'albume presenta naturalmente un pH alcalino. L'aggiunta di acido citrico attraverso il succo di limone modifica il pH e, di conseguenza, le interazioni elettrostatiche tra le proteine.

L'acidificazione può avvicinare alcune proteine al loro punto isoelettrico, modificandone le interazioni all'interfaccia aria-acqua. Può inoltre rallentare la formazione di alcuni legami disolfuro coinvolti nell'aggregazione proteica, limitando il rischio di sovramontare l'albume.

Il comportamento esatto dipende dal pH raggiunto, dalla composizione proteica e dalle condizioni di lavorazione.

Il risultato ricercato è una schiuma stabile, elastica e sufficientemente resistente da sopravvivere all'incorporazione delle polveri.

È lo stesso principio alla base dell'utilizzo del cremor tartaro nella preparazione delle meringhe.

Il limone, quindi, non è un agente lievitante.

È un modificatore delle proprietà della schiuma.

In questa serie di prove, però, non ho fatto un confronto con e senza limone. La sua utilità nella mia formulazione rimane una scelta motivata dalla teoria, non un effetto isolato sperimentalmente.

## Stiff peaks: un errore che ha migliorato la ricetta

Inizialmente montavo gli albumi fino a ottenere una schiuma relativamente morbida.

Durante uno degli esperimenti, involontariamente, li ho montati a neve molto più ferma.

Il risultato è stato interessante: il tortino ha avuto un'espansione in forno nettamente superiore rispetto alle prove precedenti.

Questo ha però introdotto un nuovo problema.

Una struttura più alta e aerata può rallentare il trasferimento del calore verso il centro. L'aria incorporata riduce la conducibilità termica apparente del sistema, mentre il maggiore spessore aumenta la distanza che il calore deve percorrere.

Una montata migliore non implica quindi necessariamente una cottura più rapida.

Anzi.

La montata a neve ferma è comunque diventata la mia configurazione preferita. Il risultato è più soffice e la struttura, quando correttamente stabilizzata, è decisamente migliore.

L'obiettivo è ottenere picchi fermi senza arrivare a una schiuma secca, granulosa o sovramontata.

## L'esperimento senza amido

Dieci grammi di amido di mais apportano circa 35 kcal.

Non sono molte, ma in una ricetta progettata per massimizzare la densità proteica sembrava ragionevole chiedersi se fossero realmente necessarie.

Dopotutto, con 200 g di albumi e 40 g di whey, il sistema contiene già una quantità considerevole di proteine capaci di formare una struttura durante il riscaldamento.

Ho quindi eliminato completamente l'amido.

### Test A — 0 g di amido

- Albumi montati a neve ferma.
- Prima fase di cottura: 30 minuti in forno statico a 150 °C.
- Temperatura al cuore dopo questa fase: circa 80 °C.

L'espansione in forno è stata notevole.

La struttura inizialmente sembrava persino migliore rispetto alla versione contenente amido.

Il problema era l'interno: estremamente umido, quasi bagnato.

La prima ipotesi è stata una cottura insufficiente. Ho provato a proseguire la cottura aumentando la temperatura del forno, ma la temperatura al cuore restava intorno a 80 °C: l'esterno si è seccato e bruciato, mentre l'interno è rimasto bagnato. **Gli 80 °C non erano quindi un punto di arresto scelto: non sono riuscito a raggiungere in forno gli 89 °C del Test B senza deteriorare l'esterno.**

Solo dopo questo tentativo sono passato al microonde, portando la temperatura al cuore a circa 90 °C. Cambiare metodo di riscaldamento, però, non permette di verificare l'ipotesi della cottura insufficiente in modo controllato.

Risultato:

**collasso della struttura e interno ancora molliccio.**

Il microonde introduce una variabile confondente, perché il suo meccanismo di riscaldamento è differente da quello del forno. Non posso quindi attribuire il collasso esclusivamente all'assenza dell'amido.

Un'ipotesi è che il riscaldamento volumetrico, non necessariamente uniforme, abbia generato vapore troppo rapidamente per una matrice ancora poco resistente, rompendo le pareti delle bolle. L'aumento della pressione del vapore è discusso anche per le [torte cotte al microonde](https://www.sciencedirect.com/science/article/pii/S0023643810000083), ma qui il meccanismo del collasso non è stato misurato.

Rimane però un dato interessante: anche raggiungendo una temperatura interna elevata, non ho ottenuto una mollica soddisfacente.

### Test B — 10 g di amido

Ho ripetuto l'esperimento mantenendo la montata a neve ferma e reintroducendo 10 g di amido.

- Forno statico a 150 °C.
- Tempo di cottura: 30 minuti.
- Temperatura al cuore: circa 89 °C.

Il tortino si è espanso meno rispetto alla versione senza amido.

L'interno era ancora leggermente umido, ma molto meno rispetto al test precedente.

Soprattutto, una volta fuori dal forno, la mollica non è collassata.

Il tortino si è comunque sgonfiato durante il raffreddamento: è normale. Perdere parte del volume raggiunto in forno non significa perdere la struttura interna. Anche dopo diverse ore la mollica era stabile e soffice.

| Parametro | Senza amido | Con 10 g di amido |
|---|---|---|
| Espansione in forno | Molto elevata | Inferiore |
| Temperatura al cuore dopo 30 min | ~80 °C | ~89 °C |
| Umidità interna | Molto elevata | Moderata |
| Consistenza | Molliccia | Soffice |
| Stabilità finale | Insufficiente dopo il microonde | Mollica stabile anche a freddo, con normale calo di volume |

**Il limite principale del confronto è che in forno il Test A è rimasto a circa 80 °C, mentre il Test B è arrivato a circa 89 °C.** Il tentativo di far salire la temperatura del primo ha deteriorato l'esterno senza raggiungere lo stesso valore al cuore. Questa difficoltà è parte del risultato osservato, ma lascia i due tortini con storie termiche diverse e limita il confronto sull'effetto dell'amido.

L'ovalbumina costituisce circa metà delle proteine dell'albume. La sua denaturazione viene spesso collocata intorno a 80–84 °C, ma non è un interruttore: pH, composizione e velocità di riscaldamento spostano la transizione, e conta il tempo di permanenza. A 80 °C può già essere in corso; la sola lettura della sonda non dice quanto sia consolidata la rete. Lo mostrano studi sulle [proprietà termiche dell'ovalbumina](https://www.mdpi.com/2310-2861/11/6/470) e sulla sua [cinetica di denaturazione](https://pmc.ncbi.nlm.nih.gov/articles/PMC2366979/).

Nel Test A la rete potrebbe quindi essere stata meno consolidata: parte della differenza con il Test B può dipendere dai 9 °C in più, non solo dall'amido. Il successivo passaggio al microonde non elimina questo limite.

Il confronto più informativo sarebbe cuocere entrambe le versioni nello stesso forno e stampo, con la stessa montata, **fino alla stessa temperatura al cuore misurata con la sonda**, registrando tempi e perdita di peso. La temperatura finale uguale non rende identiche le storie termiche, ma riduce una differenza importante.

Per ora questi risultati orientano la scelta pratica di tenere l'amido, senza dimostrare quanto del miglioramento dipenda da esso.

## Cosa fa realmente l'amido?

La mia interpretazione attuale è che, in questa particolare ricetta, l'amido contribuisca soprattutto alla **qualità della texture interna**, mentre la struttura primaria dipende prevalentemente dalla rete proteica.

Durante il riscaldamento in presenza di acqua, i granuli di amido si rigonfiano e gelatinizzano.

Questo modifica la viscosità della fase acquosa e riduce la mobilità dell'acqua all'interno della matrice.

L'amido non elimina l'acqua.

Ne modifica la distribuzione e il comportamento.

Una matrice proteica contenente molta acqua può avere una consistenza umida, elastica o gommosa anche quando le proteine sono sufficientemente coagulate.

La presenza dell'amido permette di ottenere una microstruttura più simile a quella di una normale mollica.

La mia ipotesi di lavoro è quindi:

- Albumi: aerazione e struttura primaria.
- Whey: contributo nutrizionale e formazione della rete proteica.
- Amido: gestione dell'acqua, consistenza della mollica e stabilizzazione della struttura finale.

L'amido rimane nella formulazione.

Trentacinque calorie sono un prezzo ragionevole da pagare per ottenere una texture nettamente migliore.

## Il sistema dolcificante

La formulazione utilizza due polioli:

**5 g di eritritolo + 10 g di maltitolo.**

L'eritritolo ha un apporto energetico trascurabile, una dolcezza inferiore al saccarosio e un caratteristico effetto rinfrescante dovuto alla sua dissoluzione endotermica.

Il maltitolo possiede un profilo sensoriale più simile a quello dello zucchero, ma apporta circa 2,4 kcal/g.

La combinazione permette di ottenere un buon compromesso tra dolcezza, gusto e apporto calorico.

Il costo energetico complessivo del sistema dolcificante è di circa 24 kcal.

## L'esperimento senza cioccolato

Un altro candidato apparentemente ideale per l'eliminazione erano le gocce di cioccolato.

Quindici grammi apportano circa 78 kcal.

Dal punto di vista puramente nutrizionale sono uno degli ingredienti meno efficienti della ricetta.

Ho quindi provato a eliminarle.

Il risultato è stato sorprendentemente deludente: il tortino perdeva gran parte della sua piacevolezza.

Nonostante le whey fossero già aromatizzate, il sapore risultava molto meno interessante.

Le gocce non svolgono soltanto una funzione aromatica. Introducono una componente lipidica localizzata, un contrasto di consistenza e piccoli punti ad alta intensità sensoriale.

Sono qualcosa che un semplice aroma alimentare difficilmente può sostituire completamente.

Ho inoltre scoperto che funziona meglio distribuirle sulla superficie anziché incorporarle nell'impasto.

Questo offre due vantaggi:

1. evita di disturbare la schiuma durante la preparazione;
2. rende il cioccolato maggiormente percepibile a parità di quantità.

Le gocce rimangono.

Anche in questo caso, il costo calorico è giustificato dal risultato.

## Procedimento

### 1. Montare gli albumi

Preriscaldare il forno statico a 150 °C.

Inserire la farfalla nel Bimby, aggiungere 200 g di albumi e un cucchiaio di succo di limone.

Montare a velocità 3,5.

Quando inizia a formarsi la schiuma, aggiungere progressivamente eritritolo e maltitolo.

Continuare fino a ottenere una montata a neve ferma, ancora lucida e non granulosa.

### 2. Preparare le polveri

Miscelare separatamente 40 g di whey e 10 g di amido di mais.

### 3. Incorporare le polveri

Aggiungere gradualmente le polveri agli albumi montati, utilizzando una spatola e movimenti delicati dal basso verso l'alto.

In uno dei primi esperimenti avevo utilizzato il Bimby a velocità 6 per circa 30 secondi.

Avevo ottenuto un impasto perfettamente omogeneo.

E distrutto praticamente tutta la schiuma.

L'obiettivo non è la massima omogeneità possibile, ma la migliore omogeneità compatibile con la conservazione della struttura aerata.

### 4. Aggiungere il cioccolato

Trasferire il composto nello stampo e distribuire 15 g di gocce di cioccolato esclusivamente sulla superficie.

### 5. Cuocere

La configurazione attuale è:

**Forno statico preriscaldato — 150 °C — circa 30 minuti.**

Con una montata meno ferma erano sufficienti circa 20 minuti. La nuova struttura, più voluminosa, ha richiesto una cottura più lunga.

Nell'ultimo test la temperatura al cuore dopo 30 minuti era di circa 89 °C. È il dato osservato, non ancora un criterio di fine cottura validato per questa ricetta.

L'umidità residua del Test B potrebbe dipendere anche da una cottura da prolungare. Per molte torte si indicano temperature al cuore nell'ordine di 93–99 °C, ma la soglia dipende dalla formula e va affiancata alla valutazione della mollica, come spiega [King Arthur Baking](https://www.kingarthurbaking.com/blog/2019/07/01/how-to-tell-when-cake-is-done). Non posso quindi concludere che 89 °C significhino automaticamente «crudo», né trasferire una soglia universale a questo impasto ricco di proteine.

**Prossima prova, ancora da fare:** forno statico a 140 °C per più tempo, usando circa 94 °C al cuore come obiettivo sperimentale. L'idea è prolungare la cottura interna con una temperatura esterna più bassa, verificando se la superficie scurisce meno e se la mollica migliora dopo il raffreddamento. Controllerò anche l'eventuale aumento di gommosità o secchezza.

Il tempo di cottura va comunque adattato al volume dell'impasto, alle dimensioni dello stampo e alle caratteristiche del forno. La sonda servirà a rendere le prossime prove confrontabili, insieme al giudizio sulla consistenza finale.

### 6. Lasciare assestare

**Appena uscito dal forno, il tortino si sgonfia: è tutto normale.** Durante la cottura l'aria incorporata si espande e il vapore contribuisce a sostenere il volume. Raffreddandosi, i gas si contraggono e parte del vapore condensa: il tortino perde un po' di altezza e si assesta.

Il volume massimo raggiunto in forno non è quindi quello definitivo. Il risultato da valutare è la mollica dopo il raffreddamento: deve rimanere soffice e coesa. Questo normale assestamento è diverso dal collasso con interno bagnato e molliccio osservato nel test senza amido.

## Debugging the oven

Ho sperimentato diverse metodiche di cottura.

Il microonde è sicuramente efficiente dal punto di vista temporale, ma non ha prodotto una struttura soddisfacente. Il tortino cresceva meno e il fondo rimaneva eccessivamente umido.

Anche l'aggiunta di una fase finale con grill non ha risolto il problema.

La friggitrice ad aria si è dimostrata troppo aggressiva sulla superficie.

Il forno statico rimane la soluzione migliore.

Non considero particolarmente promettente il passaggio al ventilato, anche perché la superficie tende già a imbrunire più di quanto vorrei.

Eritritolo e maltitolo non sono zuccheri riducenti e non forniscono il gruppo carbonilico necessario ad avviare la reazione di Maillard. Il ruolo limitato dei polioli nella doratura è documentato anche in [prove con maltitolo](https://www.mdpi.com/2304-8158/10/11/2545).

Il lattosio eventualmente presente nelle whey, soprattutto se concentrate, è invece riducente e può reagire con i gruppi amminici delle proteine, fra cui quelli della lisina: è una combinazione studiata nei [sistemi whey–lattosio](https://www.mdpi.com/2304-8158/11/7/897). Le proteine da sole non bastano a spiegare una reazione di Maillard.

Anche la composizione delle gocce conta, ma non tutti i loro zuccheri sono automaticamente riducenti: il saccarosio, per esempio, non lo è, mentre i prodotti della sua idrolisi possono esserlo. Questo meccanismo è stato studiato in [torte con zucchero e succo di limone](https://www.ijpab.com/form/2019%20Volume%207,%20issue%204/IJPAB-2019-7-4-255-260.pdf). Il colore del cacao e altri processi termici complicano ulteriormente l'osservazione. Usare polioli, insomma, non rende l'impasto privo di zuccheri né identifica da solo la causa della doratura.

Aumentare ulteriormente il trasferimento di calore verso la superficie potrebbe quindi peggiorare il problema.

Una delle prossime prove sarà una breve fase di asciugatura a forno spento, con lo sportello leggermente aperto, dopo la normale cottura statica.

## Iteration log

| Test | Risultato | Status |
|---|---|---|
| Miscelazione meccanica dopo la montata | Distruzione della schiuma | Rejected |
| Microonde a 600 W | Fondo umido e volume ridotto | Rejected |
| Microonde + grill | Miglioramento superficiale insufficiente | Rejected |
| Friggitrice ad aria | Cottura superficiale troppo aggressiva | Rejected |
| Forno statico, 150 °C | Migliore equilibrio complessivo | Accepted |
| Gocce nell'impasto | Minore percezione del cioccolato | Replaced |
| Gocce in superficie | Migliore risultato sensoriale | Accepted |
| Acidificazione con limone | Stabilizzazione attesa; manca il confronto senza limone | Accepted (teorico) |
| Montata a neve ferma | Migliore volume e sofficità | Accepted |
| Eliminazione dell'amido | Interno bagnato e molliccio; temperatura finale diversa | Rejected |
| Neve ferma + 10 g di amido | Struttura soffice e stabile | Accepted |
| Eliminazione delle gocce | Marcato peggioramento del gusto | Rejected |
| Confronto con/senza amido alla stessa temperatura al cuore | Da valutare | Pending |
| Forno a 140 °C fino a circa 94 °C al cuore | Ipotesi da provare | Pending |
| Confronto con/senza limone | Da valutare | Pending |
| Asciugatura finale a forno spento | Da valutare | Pending |
| Aromi alimentari concentrati | Da valutare | Pending |

## The nutritional stack

Utilizzando i valori nutrizionali di riferimento degli ingredienti, il profilo dell'intero tortino è approssimativamente il seguente:

| Parametro | Valore |
|---|---:|
| Energia | 384 kcal |
| Proteine | 48,7 g |
| Carboidrati non-polioli | 27,5 g |
| Polioli | 15 g |
| Grassi | 6,4 g |
| Proteine per 100 kcal | 12,7 g |
| Proteine per 100 g di ingredienti | 16,5 g |

I valori per 100 g si riferiscono alla somma degli ingredienti prima della cottura. La densità proteica effettiva del prodotto cotto sarà superiore a causa della perdita di acqua.

Per calcolarla correttamente è sufficiente pesare il tortino dopo la cottura.

## Protein Cake Lab

Per esplorare le possibili modifiche della formulazione ho realizzato un piccolo calcolatore interattivo.

Il tool permette di modificare le quantità degli ingredienti, personalizzare i valori nutrizionali sulla base delle etichette e osservare immediatamente gli effetti su calorie, macronutrienti e densità proteica.

I polioli vengono rappresentati separatamente dagli altri carboidrati.

È inoltre possibile inserire il peso effettivo del tortino dopo la cottura.

{% include protein-cake-lab.html %}

[Apri il calcolatore interattivo]({{ '/calcolatore-tortino.html' | relative_url }})

## The cost of optimization

Una delle cose più interessanti emerse durante questi esperimenti è che gli ingredienti nutrizionalmente meno efficienti non sono necessariamente quelli da eliminare.

| Ingrediente | Costo energetico | Funzione |
|---|---:|---|
| Amido di mais | 35 kcal | Texture e gestione dell'acqua |
| Gocce di cioccolato | 78 kcal | Gusto e contrasto sensoriale |
| Maltitolo | 24 kcal | Dolcezza |

Eliminando questi tre ingredienti risparmierei circa 137 kcal.

Otterrei un prodotto con una densità proteica molto più elevata.

E probabilmente molto meno piacevole da mangiare.

Il punto è che l'ottimizzazione nutrizionale non può essere separata dall'ottimizzazione tecnologica e sensoriale.

Non tutte le calorie che non provengono dalle proteine sono calorie sprecate.

Alcune sono un overhead necessario.

## What's next?

La struttura è ormai abbastanza soddisfacente. Restano alcuni aspetti da esplorare:

- confronto con e senza amido alla stessa temperatura al cuore;
- prova a 140 °C fino a circa 94 °C al cuore, valutando doratura e consistenza dopo il raffreddamento;
- confronto con e senza limone per isolare il contributo dell'acidificazione;
- riduzione dell'umidità interna attraverso una fase finale di asciugatura;
- eventuale riduzione dell'albume da 200 a 180 g;
- variazione del rapporto tra whey e albume;
- utilizzo di aromi alimentari concentrati;
- individuazione della quantità minima di cioccolato sensorialmente efficace.

Non ho particolare interesse a eliminare nuovamente l'amido dalla ricetta abituale; rifare il confronto in condizioni più comparabili servirebbe a capire meglio il suo contributo.

La prossima fase sarà soprattutto un'ottimizzazione fine del processo e del profilo aromatico.

## Conclusioni

Questa ricetta è diventata un piccolo problema di ottimizzazione multivariabile.

Volume, umidità, stabilità, densità proteica, calorie, dolcezza e gusto sono variabili che interagiscono tra loro.

Ottimizzarne una singolarmente può peggiorare tutte le altre.

L'amido e il cioccolato sono probabilmente gli esempi migliori: entrambi sembravano ingredienti facilmente sacrificabili, ed entrambi si sono rivelati importanti per la qualità del prodotto.

La ricetta migliore non è quella con il rapporto proteine/calorie matematicamente più alto.

È quella che riesce ad avvicinarsi abbastanza a quel limite senza ricordarti, a ogni boccone, che stai cercando di ottimizzare qualcosa.

---

### Riferimenti scientifici e tecnici

- [Ingredient functionality in batter type cake making](https://www.sciencedirect.com/science/article/pii/S0924224413000083)
- [Scientific gastronomy: on the mechanism of meringue stabilization](https://www.sciencedirect.com/science/article/pii/S0308814623017399)
- [The role of ingredients on thermal and rheological properties of cake batters and the impact on microcake texture](https://www.sciencedirect.com/science/article/pii/S0023643815003096)
- [Rheological properties of angel food cake made with pH unfolded and refolded egg albumen](https://www.sciencedirect.com/science/article/pii/S0023643809003132)
- [Effect of whey protein isolate addition on physical, structural and sensory properties of sponge cake](https://www.sciencedirect.com/science/article/pii/S0268005X16302697)
