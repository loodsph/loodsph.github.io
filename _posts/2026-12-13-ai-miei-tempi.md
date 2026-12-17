---
layout: post
title: "Ai miei tempi"
seo_title: "Il declino morale delle nuove generazioni esiste davvero?"
date: 2026-12-13
categories: [psicologia, statistica]
tags: [psicologia, bias, statistica, simulazioni, società]
description: "Moralità: da conservare in luogo fresco e asciutto, al riparo dalla luce. Da consumarsi preferibilmente entro: vedi retro della confezione."
pixel_icon: "ai-miei-tempi.png"
lang: it
ref: ai-miei-tempi
redirect_from:
  - /psicologia/statistica/2026/12/13/ai-miei-tempi.html
image:
  path: /assets/social/ai-miei-tempi.png
  width: 1200
  height: 630
---

Ho raggiunto quell'età in cui comincio a trovare i ragazzi di vent'anni abbastanza ~~rincoglioniti~~ rimbambiti.

La cosa mi preoccupa perché ricordo abbastanza distintamente di aver avuto vent'anni e di aver considerato rimbambiti quelli che sostenevano che i ragazzi di vent'anni fossero rimbambiti.

Si pone quindi un problema di natura epistemologica.

Sono effettivamente rimbambiti i ragazzi di vent'anni o mi sto rimbambendo io?

Le due ipotesi, peraltro, non sono mutuamente esclusive.

## Un problema di vecchia data

Ho chiesto ad Astra 6.3 high effort di trovare citazioni di personaggi illustri del passato che lamentassero il decadimento dei costumi delle generazioni successive alla propria.

{% include ai-miei-tempi/history.html %}

Interessante la questione delle suonatrici di flauto, che mi riservo di approfondire.

Il mio preferito rimane comunque Orazio. Questi sono gli ultimi tre versi della [sesta ode del terzo libro](https://www.thelatinlibrary.com/horace/carm3.shtml) (già tradotti perché questi lidi non vedranno mai un verso di latino).

> La generazione dei nostri genitori, peggiore di quella dei nostri nonni, ha generato noi, ancora peggiori, che a nostra volta genereremo una progenie ancora più corrotta.

Almeno Orazio si includeva nel processo.

## Ma può esserci un post di questo blog senza un modello matematico?

Supponiamo di poter quantificare la moralità media di una generazione attraverso una grandezza arbitraria $$M$$, misurata in Orazî (Or).

Attribuiamo alla generazione di Omero una moralità media di 100 Or.

Assumendo che ogni generazione sia moralmente peggiore della precedente di una frazione $$r$$, possiamo descrivere l'evoluzione della moralità umana attraverso la seguente equazione.

$$
M_n=M_0(1-r)^n
$$

Considerando una generazione ogni 25 anni, da Omero a oggi sono trascorse circa 113 generazioni.

Vediamo cosa succede.

{% include ai-miei-tempi/figure.html chart="horace" title="Il modello di Orazio" kind="Simulazione satirica" %}

Con un modestissimo deterioramento morale del 5% per generazione avremmo perso il 99,7% della moralità originaria.

Possiamo anche calcolare il **tempo di dimezzamento della moralità umana**. Se il tasso di decadimento è positivo e manteniamo i nostri 25 anni per generazione, otteniamo

$$
t_{1/2}=25\frac{\ln(0.5)}{\ln(1-r)}
$$

Con $$r = 5\%$$ sono circa **338 anni**.

Praticamente dovremmo essere tornati a camminare a quattro zampe secoli fa.

Ovviamente il modello è un gioco.

Ho arbitrariamente inventato una grandezza, le ho attribuito un valore e ho stabilito che variasse secondo una legge che ho deciso io.

Mi interessava però capire se qualcuno avesse affrontato il problema con un approccio metodologicamente più rigoroso del mio.

A quanto pare sì.

## The illusion of moral decline

Nel 2023 Adam Mastroianni e Daniel Gilbert hanno pubblicato su *Nature* un lavoro dal titolo [The illusion of moral decline](https://doi.org/10.1038/s41586-023-06137-x).

Gli autori hanno raccolto e analizzato dati relativi a circa **12,5 milioni di persone**, provenienti da almeno 60 Paesi, nel tentativo di rispondere ad alcune domande.

- Quanto è diffusa la convinzione che la società stia attraversando un declino morale?
- Da quanto tempo ne siamo convinti?
- Abbiamo ragione?
- Eventualmente, perché siamo convinti di qualcosa che non sta accadendo?

### Una premessa

Per una buona parte del lavoro gli autori hanno circoscritto il concetto di moralità a caratteristiche abbastanza universalmente apprezzate, come l'onestà, la gentilezza e la disponibilità verso il prossimo.

Questo ci risparmia la necessità di stabilire se indossare un paio di pantaloni con il cavallo all'altezza delle ginocchia costituisca o meno una violazione di qualche principio morale universale.

### Da quanto tempo stiamo andando a ramengo?

Gli autori hanno recuperato 177 quesiti somministrati a 220.772 cittadini americani tra il 1949 e il 2019.

Una delle domande, per farla breve, suonava più o meno così.

> Ritieni che negli ultimi decenni la nostra società sia diventata più o meno onesta?

Nell'84,18% dei quesiti la maggioranza degli intervistati riteneva che la situazione fosse peggiorata.

Hanno quindi esteso l'analisi ad altri 59 Paesi, recuperando le risposte di ulteriori 354.120 persone a 58 quesiti.

Stesso risultato per l’86,21% dei quesiti.

Pare che l'umanità sia abbastanza concorde sulla direzione intrapresa dall'umanità.

### Di chi è la colpa?

Supponiamo che nel 2005 la popolazione italiana fosse mediamente più onesta di quanto lo fosse nel 2020.

Come può essersi verificato questo fenomeno?

Ci sono due possibilità, che possono tranquillamente coesistere.

1. Le persone presenti in entrambi i periodi sono diventate più disoneste nel corso dei quindici anni.
2. Le persone uscite dalla popolazione erano mediamente più oneste di quelle che le hanno sostituite.

Gli autori hanno cercato di capire quale dei due meccanismi fosse ritenuto responsabile del declino morale.

Entrambi.

A quanto pare siamo convinti che i giovani siano peggiori di noi e che noi siamo peggiori di quanto fossimo da giovani.

### Ma stiamo effettivamente vivendo questa discesa a picco verso gli inferi del malcostume?

Qui gli autori hanno avuto un'idea tanto semplice quanto elegante.

Supponiamo di chiedere nel 1980 a un campione rappresentativo della popolazione quanto siano oneste le persone che lo circondano.

Ripetiamo la stessa identica domanda nel 1990, nel 2000, nel 2010 e nel 2020.

Se la percezione del progressivo declino morale della società riflettesse fedelmente quello che sta accadendo, a parità di criteri di valutazione dovremmo osservare una progressiva diminuzione dei punteggi.

La cosa interessante è che questi dati esistono già.

Nel corso dei decenni sono stati somministrati questionari con domande come queste.

- Ieri sei stato trattato con rispetto?
- Ritieni che le persone cerchino generalmente di aiutare gli altri o pensino prevalentemente ai propri interessi?
- Negli ultimi dodici mesi, quante volte hai aiutato uno sconosciuto a portare la spesa o una valigia?

Gli autori hanno recuperato 107 quesiti di questo tipo negli Stati Uniti, somministrati complessivamente a **4.483.136 persone tra il 1965 e il 2020**. Ciascuna domanda era stata posta almeno due volte, ad almeno dieci anni di distanza.

Hanno quindi effettuato una regressione per ciascun quesito, utilizzando l'anno di somministrazione del questionario come variabile indipendente.

Secondo quanto riportano gli autori, negli Stati Uniti l'anno spiegava in media **meno dello 0,3% della variabilità** delle risposte.

Hanno ripetuto l'analisi su **33 campioni fuori dagli Stati Uniti**, per un totale di altre **7.432.736 persone**. Meno dello **0,2%**.

La quota di variabilità delle risposte che il modello riesce a spiegare si chiama R².

Ora, anche nello stesso anno le persone danno risposte diversissime. Un R² di 0,003 sulle risposte dei singoli non mi dice che la media sia rimasta ferma. Con interviste distribuite uniformemente nel tempo, per esempio, otterrei un valore del genere anche se la media scendesse a ritmo costante di due decimi di deviazione standard nell'intero periodo.

La cosa interessante è che il **peggioramento marcato e costante** che raccontiamo quando ci chiedono del passato non si vede nelle risposte che abbiamo dato, di volta in volta, sul presente.

{% include ai-miei-tempi/figure.html chart="gss" title="La gente cerca di aiutare gli altri?" kind="Dati reali · Studio 4" %}

È come se nel 1990 tutti fossero convinti che le persone fossero migliori nel 1980.

Nel 2000 tutti fossero convinti che le persone fossero migliori nel 1990.

Nel 2010 tutti fossero convinti che le persone fossero migliori nel 2000.

Salvo poi scoprire che, quando abbiamo chiesto loro che razza di gente avessero intorno, ci hanno dato più o meno la stessa risposta per quarant'anni.

Ovviamente stiamo ancora misurando la percezione della moralità. Non disponiamo di un moralometro opportunamente tarato con cui andare in giro a effettuare misurazioni sulla popolazione.

È anche possibile che nel corso dei decenni siano cambiati i criteri con cui giudichiamo determinati comportamenti.

Abbiamo comunque un'incongruenza da spiegare.

## Come costruire un'illusione

Gli autori propongono un meccanismo che richiede due ingredienti.

### Biased exposure

Supponiamo che oggi, nella mia città, diecimila persone abbiano interagito civilmente tra di loro.

Cento abbiano aiutato un anziano a portare la spesa.

Una abbia preso a calci un cane.

Quale di queste informazioni ha maggiori probabilità di raggiungermi?

Difficilmente domani leggerò su *VareseNews* un titolo del genere.

> Varese, anche oggi migliaia di cittadini si sono comportati in maniera assolutamente ragionevole.

Le informazioni negative hanno una maggiore probabilità di attirare la nostra attenzione e di essere diffuse.

Riceviamo quindi un campione distorto delle informazioni relative al comportamento dei nostri contemporanei.

Fin qui, tuttavia, abbiamo spiegato perché potremmo avere una pessima opinione delle persone che ci circondano.

Rimane da spiegare perché dovremmo avere un'opinione migliore delle persone che ci circondavano vent'anni fa.

Anche vent'anni fa esistevano i giornali.

### Biased memory

Esiste un fenomeno psicologico chiamato [*Fading Affect Bias*](https://doi.org/10.1002/%28SICI%291099-0720%28199710%2911%3A5%3C399%3A%3AAID-ACP462%3E3.0.CO%3B2-E).

In generale, la componente emotiva associata ai ricordi negativi tende ad attenuarsi più rapidamente di quella associata ai ricordi positivi.

Posso ricordare benissimo di aver passato una giornata storta quindici anni fa senza riuscire a ricostruire quanto mi fossero girate le scatole quel giorno.

Questo introduce un'asimmetria interessante.

Quando valuto il presente ho a disposizione un flusso di informazioni nel quale gli eventi negativi sono sovrarappresentati.

Quando valuto il passato ho a disposizione una ricostruzione di quelle informazioni, nella quale parte del peso emotivo degli eventi negativi si è nel frattempo attenuato.

La combinazione dei due fenomeni potrebbe produrre la percezione di un progressivo deterioramento morale anche in una società nella quale la moralità media rimane perfettamente costante.

## Proviamo a simularlo

Costruiamo una popolazione di esseri umani estremamente noiosi che, per i prossimi cinquant'anni, si comporteranno esattamente nello stesso modo.

Di anno in anno il numero di interazioni positive rimarrà costante. Idem per quelle negative.

Per semplicità supponiamo che il 90% delle interazioni sia positivo e il restante 10% negativo.

Introduciamo un osservatore che riceve informazioni su questi comportamenti.

Definiamo un parametro $$b$$ che rappresenta quanto un evento negativo abbia maggiori probabilità di raggiungere il nostro osservatore rispetto a un evento positivo.

Se $$b=1$$ il campionamento è imparziale.

Se $$b=10$$ un evento negativo ha dieci volte la probabilità di raggiungerlo.

Chiamando $$P$$ la frazione di interazioni positive nella popolazione, la frazione di eventi positivi tra quelli osservati sarà quindi

$$
P_{obs}=\frac{P}{P+b(1-P)}
$$

Con il 90% di comportamenti positivi e un fattore di sovraesposizione pari a 10, il nostro osservatore riceverà circa il 47% di informazioni positive.

Siamo già riusciti a mettere in minoranza il 90% delle interazioni.

Introduciamo ora la memoria.

Attribuiamo ai ricordi positivi e negativi due differenti velocità di attenuazione del loro peso emotivo.

$$
W_+(t)=e^{-\lambda_+t}
$$

$$
W_-(t)=e^{-\lambda_-t}
$$

Dove $$t$$ rappresenta il numero di anni trascorsi dall'evento. Oggi, quindi, $$t=0$$. Se chiamo $$T$$ l’emivita del peso emotivo di un ricordo, il corrispondente tasso di decadimento è $$\lambda=\ln(2)/T$$.

Se i ricordi negativi perdono peso più rapidamente di quelli positivi, avremo

$$
\lambda_->\lambda_+
$$

Possiamo quindi costruire un indice estremamente rudimentale della moralità percepita di un determinato periodo storico.

$$
M(t)=
\frac{P e^{-\lambda_+ t}}
{P e^{-\lambda_+ t}+b(1-P)e^{-\lambda_- t}}
$$

Vediamo cosa succede.

{% include ai-miei-tempi/figure.html chart="memory" title="Costruisci il tuo declino morale" kind="Simulazione illustrativa" %}

La cosa divertente è che siamo riusciti a produrre un declino morale senza che un singolo individuo abbia modificato il proprio comportamento.

Abbiamo modificato esclusivamente il modo in cui l'osservatore acquisisce e conserva le informazioni.

Anche questo modello è una semplificazione abbastanza brutale.

Ho assunto che qualsiasi comportamento umano sia classificabile come positivo o negativo, che tutti i comportamenti abbiano lo stesso peso iniziale e che il decadimento della componente emotiva di un ricordo segua una cinetica del primo ordine.

I parametri sono arbitrari e il modello non ha alcuna pretesa di quantificare il fenomeno reale.

Mi interessava verificare se fosse possibile ottenere l'effetto osservato utilizzando un meccanismo relativamente semplice.

## Facciamo delle previsioni

Una delle cose che ho particolarmente apprezzato di questo lavoro è che gli autori si sono presi la briga di ricavare delle previsioni verificabili dal meccanismo che hanno proposto.

### Previsione n. 1: «Va tutto male, ma *altrove*»

Le informazioni che ricevo sulle persone che conosco personalmente dovrebbero essere meno soggette alla distorsione del campionamento descritta precedentemente.

Di un mio amico conosco anche i comportamenti assolutamente ordinari, quelli che non finirebbero mai su un giornale.

Dovrei quindi percepire un declino morale meno marcato tra le persone che conosco.

Gli autori hanno chiesto ai partecipanti di valutare il cambiamento della moralità tra il 2005 e il 2020, distinguendo la popolazione generale dalle persone appartenenti alla propria cerchia di conoscenze.

È venuto fuori quanto segue.

- Le persone in generale erano peggiorate.
- Le persone che conoscevano personalmente, e che frequentavano in entrambi i periodi, erano addirittura migliorate.
- Il giudizio negativo sulle nuove generazioni si attenuava quando riguardava i giovani conosciuti personalmente.

Insomma, il mondo è pieno di gente poco raccomandabile, ma abbiamo avuto tutti una discreta fortuna nella scelta delle nostre frequentazioni.

### Previsione n. 2: «La profonda nostalgia di tempi mai vissuti, la vita per interposta persona»

Questa è bellissima.

Se uno dei meccanismi responsabili dell'illusione è la distorsione dei nostri ricordi, cosa succede se chiediamo a una persona di valutare il declino morale avvenuto in un periodo del quale non può avere alcun ricordo?

Ad esempio, **prima della sua nascita**.

Gli autori hanno analizzato le risposte di 387 persone. Hanno chiesto loro di dare un voto da 1 a 7 alla moralità della popolazione in cinque momenti storici.

- Quarant'anni prima della propria nascita.
- Vent'anni prima della propria nascita.
- L'anno della propria nascita.
- L'anno in cui avevano compiuto vent'anni.
- L'anno di somministrazione del questionario (2021).

Ai 38 intervistati sotto i 25 anni è stata risparmiata la domanda sui vent'anni. Per quella ho contato 349 risposte nel file `study5b.csv` contenuto nell'[archivio degli autori (ZIP)](https://osf.io/download/tv5jr/).

Il risultato è stato il seguente.

{% include ai-miei-tempi/figure.html chart="birth" title="Quanto erano perbene le persone?" kind="Dati reali · Studio 5b" %}

Non è emersa alcuna evidenza di un declino morale percepito nei quarant'anni precedenti alla nascita degli intervistati.

Tra vent'anni prima della nascita e l'anno della nascita si passa da 5,14 a 5,13 (*p* = 0,87).

Il declino compariva nel periodo successivo alla loro nascita.

Mi sono dovuto fermare qualche secondo ad apprezzare il risultato.

## Una precisazione

A questo punto qualcuno potrebbe giustamente farmi notare che esistono studi che documentano un peggioramento di alcune capacità cognitive nelle generazioni più recenti.

Esiste ad esempio un fenomeno chiamato *Reverse Flynn Effect*, ovvero l'inversione della tendenza all'aumento dei punteggi ottenuti nei test di intelligenza osservata durante buona parte del Novecento. È quello che è successo, tra l'altro, [in Norvegia](https://doi.org/10.1073/pnas.1718793115).

Esistono anche [lavori abbastanza interessanti](https://doi.org/10.1001/jama.2025.16613) sulla relazione tra l'utilizzo dei social network e lo sviluppo cognitivo degli adolescenti.

Sono argomenti che mi piacerebbe approfondire separatamente.

Ho volutamente circoscritto questo post alla percezione del decadimento morale e dei costumi.

Stabilire se un quindicenne di oggi comprenda un testo scritto meglio o peggio di un quindicenne del 1980 è un problema sul quale possiamo ragionevolmente pensare di raccogliere dei dati comparabili.

Stabilire se sia moralmente più riprovevole ascoltare Sfera Ebbasta piuttosto che i Led Zeppelin presenta qualche difficoltà metodologica aggiuntiva (anche se sono *fortemente* orientato, d'altronde ho iniziato il post mettendo le mani avanti).

## Il sistema di riferimento

Supponiamo che io sia nato nel 1950.

A vent'anni porto i capelli lunghi, ascolto i Led Zeppelin, faccio sesso prima del matrimonio e ho un rapporto piuttosto conflittuale con l'autorità.

Mio padre, nato nel 1920, ritiene che la mia generazione abbia perso qualsiasi valore morale.

Passano cinquant'anni.

Continuo ad ascoltare i Led Zeppelin, ho sensibilmente meno capelli e ritengo che i ragazzi che ascoltano la trap, si fanno i tatuaggi in faccia e pubblicano balletti su TikTok abbiano perso qualsiasi valore morale.

Nel frattempo il sesso prematrimoniale ha smesso di rappresentare un problema di particolare rilevanza.

Cos'è successo?

È possibile che io abbia avuto la straordinaria fortuna di nascere esattamente nel momento storico in cui l'umanità ha raggiunto il perfetto equilibrio tra libertà individuale e decenza pubblica.

È anche possibile che abbia arbitrariamente utilizzato come metro di giudizio i costumi dell'epoca in cui si è formata la mia personalità.

Propendo per la seconda.

In [Quel giorno a Disneyland]({% post_url 2026-01-18-bugs-bunny %}) mi ero già occupato della curiosa tendenza degli esseri umani a provare nostalgia per epoche che hanno vissuto esclusivamente per interposta persona.

Avevo tuttavia trascurato una questione che, per ragioni anagrafiche, comincia a interessarmi personalmente.

**Il fatto che io ci fossi mi rende un testimone attendibile?**

Nel 2019 John Protzko e Jonathan Schooler hanno pubblicato su *Science Advances* un lavoro dal titolo [Kids these days: Why the youth of today seem lacking](https://doi.org/10.1126/sciadv.aav5916).

Più uno dava importanza all'autorità, più tendeva a lamentarsi del fatto che i ragazzini non rispettassero più gli anziani. Chi andava meglio a un test di vocabolario era più incline a trovarli meno intelligenti. E chi riconosceva più scrittori in un elenco di nomi era più convinto che ai ragazzini di oggi piacesse meno leggere.

Fin qui posso anche immaginare che, se leggo parecchio, mi accorga con una certa facilità che tu non apri un libro neanche per sbaglio.

La parte divertente viene dopo.

A 1.500 persone hanno fatto fare il test di riconoscimento degli autori. Ad alcune hanno detto che si erano piazzate nel primo 15% della popolazione. Ad altre nell'ultimo 15%.

Il piccolo dettaglio è che l'hanno deciso tirando a sorte.

Chi si era sentito dire di essere andato male ricordava, in media, di aver apprezzato un po' meno la lettura **da bambino**. E chi ricordava di aver letto con meno piacere tendeva a giudicare un po' meno severamente i bambini di oggi.

L'effetto indiretto, quello che passa per il ricordo dell'infanzia, era piccolo (β = −0,009). L'effetto diretto del feedback sul giudizio che gli adulti davano dei ragazzi non era statisticamente significativo.

In pratica, per ricostruire quanto mi piacesse leggere da ragazzino, a quanto pare mi aiuto con l'opinione che ho di me oggi.

Mi rimane però una curiosità. In che momento «a vent'anni ascoltavo i Led Zeppelin» è diventato «ai miei tempi ascoltavamo tutti buona musica»?

## Conclusioni

Il fatto che da tremila anni le persone si lamentino delle generazioni successive non implica che da tremila anni abbiano sistematicamente torto.

Se ogni mattina, uscendo di casa, sostenessi che sta per piovere, dopo qualche anno avreste ottime ragioni per dubitare delle mie capacità di meteorologo.

Avreste qualche ragione in meno per lasciare a casa l'ombrello nel bel mezzo di un temporale.

È perfettamente possibile che alcuni comportamenti siano diventati più frequenti, che alcune convenzioni sociali siano scomparse e che alcune di queste trasformazioni abbiano conseguenze indesiderabili.

Quello che invece trovo statisticamente piuttosto curioso è che, nell'arco di qualche migliaio di anni di civiltà umana, una quantità impressionante di individui abbia avuto la singolare fortuna di assistere al momento esatto della storia in cui è cominciato il declino morale dell'umanità.

**E che questo momento storico coincida, con una certa regolarità, con la propria nascita.**

---

## Riferimenti

- Mastroianni, A. M. & Gilbert, D. T. (2023). [The illusion of moral decline](https://doi.org/10.1038/s41586-023-06137-x). Nature, 618, 782–789.
- Protzko, J. & Schooler, J. W. (2019). [Kids these days: Why the youth of today seem lacking](https://doi.org/10.1126/sciadv.aav5916). Science Advances, 5(10), eaav5916.
- Walker, W. R., Vogl, R. J. & Thompson, C. P. (1997). [Autobiographical memory: Unpleasantness fades faster than pleasantness over time](https://doi.org/10.1002/%28SICI%291099-0720%28199710%2911%3A5%3C399%3A%3AAID-ACP462%3E3.0.CO%3B2-E). Applied Cognitive Psychology, 11(5), 399–413.
- Bratsberg, B. & Rogeberg, O. (2018). [Flynn effect and its reversal are both environmentally caused](https://doi.org/10.1073/pnas.1718793115). PNAS, 115(26), 6674–6678.
- Nagata, J. M. et al. (2025). [Social Media Use Trajectories and Cognitive Performance in Adolescents](https://doi.org/10.1001/jama.2025.16613). JAMA, 334(21), 1948–1950.
