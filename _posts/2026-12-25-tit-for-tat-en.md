---
layout: post
title: "Tit for Tat"
seo_title: "Prisoner's dilemma: is Tit for Tat really the best strategy?"
date: 2026-12-25
categories: [scienza, filosofia]
tags: [game theory, prisoner's dilemma, cooperation, evolution, simulations]
description: "How I implemented game theory"
pixel_icon: "dilemma.png"
smooth_image: true
lang: en
ref: tit-for-tat
image:
  path: /assets/social/tit-for-tat-en.png
  width: 1200
  height: 630
---

Adler says that almost all psychological distress starts or shows up in our relationships with other people, and I basically agree. There is (thankfully) no instruction manual for human relationships (not yet, at least). So it comes quite naturally (to me, at least) to wonder what the optimal way of handling them is. Not the best way, that's personal, but I do believe some behaviours work better than others.

I think that *game theory*, deep down, is also this: an attempt to rationalise and optimise relationships between people.

A few small premises.

This isn't meant to be a "moral" analysis, but a utilitarian one. We'll see that the two often coincide.

## What is a zero-sum game?

Basically, it's a game where one side wins and the other loses: chess, football and so on.

Here's an example of a game that isn't zero-sum: you have pasta, I have olive oil and someone else has legumes. We can trade fair amounts of calories from our respective foods, so that we all end up with a much better balanced diet. Nobody had to lose for someone else to gain.

{% include chartjs.html defer=true %}
{% raw %}
<style>
/* Figure di «Tit for Tat». Le variabili chiaro/scuro del blog guidano anche i canvas. */
.post-content figure.pf {
  --pf-ink: var(--text-color);
  --pf-muted: var(--text-muted);
  --pf-paper: var(--card-bg);
  --pf-grid: var(--border-color);
  --pf-tf2t: #11766a;
  --pf-tra: #bb502f;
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
  --pf-tf2t: #5cd5bc;
  --pf-tra: #ff987c;
  color-scheme: dark;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .post-content figure.pf {
    --pf-tf2t: #5cd5bc;
    --pf-tra: #ff987c;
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
.pf select:hover, .pf button:hover { border-color: var(--pf-tra); }
.pf :focus-visible { outline: 2px solid var(--pf-tra); outline-offset: 3px; }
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
}
</style>
{% endraw %}

## The rules of the game

The game we're talking about is called the *prisoner's dilemma*. It's played by two people. In every round each of them chooses whether to cooperate or defect, that is, betray the other, without knowing what the other is choosing.

Points are awarded like this:

- **we both cooperate:** 3 points each;
- **one defects and the other cooperates:** 5 points to the one who defects, 0 to the one who cooperates;
- **we both defect:** 1 point each.

This goes on for many rounds, and at the end the points are added up. The goal is to score as many as possible. Scoring more than the other player is not required.

One rule is missing: neither player knows when the match ends.

If there were 200 rounds and we both knew it, I'd already know what to do in the last one. I defect, because I score more either way and the other player has no chance left to make me pay for it. They are obviously thinking the same thing, so round 200 is already decided. But then the last round with anything left to decide is 199, and the same reasoning applies there. Then 198, 197 and so on, until we're betraying each other from round one.

If I don't know when it ends, though, there can always be another round, and what I do now may come back to me.

This is **very important**: it means that if we're only going to interact once, it pays for me to try to get you to cooperate and then not cooperate myself. If we're going to interact again (as in real life), how much I gain by screwing you over changes.

Below you can play two strategies against each other. Matches in the simulator last 200 rounds, but the strategies don't know that. Two are enough to get started: *Always Defect*, which does what it says on the tin, and *Tit for Tat*, which cooperates in the first round and then copies the other player's last move.

<figure id="pf-partita" class="pf">
  <div class="pf-heading"><strong>One match, move by move</strong><span>Simulated match</span></div>
  <div class="pf-body" hidden>
    <div class="pf-controls"></div>
    <div class="pf-moves"><canvas role="img" aria-label="The moves of a match"></canvas></div>
    <div class="pf-key"><span><i class="c"></i>cooperates</span><span><i class="d"></i>defects</span><span><i class="e"></i>wrong move</span></div>
    <div class="pf-results" aria-live="polite" aria-atomic="true"></div>
  </div>
  <div class="pf-fallback">After two hundred rounds, Always Defect beats Tit for Tat 204 to 199. Two Tit for Tats draw 600 to 600. The interactive version requires JavaScript.</div>
  <figcaption>Each column is a round: the first player on top, the second below. Read it from left to right, one strip after the other.</figcaption>
</figure>

There are eleven strategies in the menus, if you want to try them against each other.

| Strategy | What it does |
|---|---|
| Always Cooperate | Cooperates, whatever you do |
| Always Defect | Defects, whatever you do |
| Random | Flips a coin |
| Tit for Tat (TFT) | Starts by cooperating, then copies your last move |
| Suspicious TFT | Like Tit for Tat, but starts by defecting |
| Generous TFT | Like Tit for Tat, but forgives one defection in ten |
| Tit for Two Tats | Defects only if you defect twice in a row |
| Grudger | Cooperates until you defect. Then it defects forever |
| Pavlov | If a move paid off it repeats it, otherwise it switches |
| Extortionate ZD | Cooperates now and then, just enough to earn more than you |
| Generous ZD | The opposite: if someone has to lose out, it's the one that does |

ZD stands for *zero-determinant*, a family of strategies [described in 2012](https://doi.org/10.1073/pnas.1206569109) by William Press and Freeman Dyson (yes, the one with the sphere).

## The tournament

A single match doesn't tell you much, because how well a strategy does depends on who it's facing. To compare them you have to play them all against each other and add up the points.

That's what the political scientist Robert Axelrod did. He asked a group of experts to send him one strategy each, written as a computer program. The [first tournament](https://doi.org/10.1177/002200278002400101) received 14 of them, and the shortest one won: Tit for Tat, sent in by Anatol Rapoport.

Axelrod then sent the participants his analysis of the results and organised [another one](https://doi.org/10.1177/002200278002400301). This time there were 62 strategies, and the people writing them already knew who had won and why. Tit for Tat won again.

What follows are the results of the second tournament, as [told by Douglas Hofstadter](https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/AxelrodComputerTournaments.ExcerptsFromHofstadterSciAmArticle.1983.pdf) (yes, we'll get to that incredible masterpiece).

These are the top eight.

| | Who sent it | How it plays | Defects first? |
|---|---|---|---|
| 1 | Anatol Rapoport | Tit for Tat | No |
| 2 | Danny Champion | Cooperates for 10 rounds, plays Tit for Tat for 15, then only responds to those who defect often | No |
| 3 | Otto Borufsen | Tit for Tat, but if both sides keep defecting it tries to make peace | No |
| 4 | Rob Cave | Responds to a defection every other time, until the other goes too far | No |
| 5 | William Adams | Lets the first defections go, then responds only to some | No |
| 6 | Jim Graaskamp and Ken Katzen | Tit for Tat, but if it's scoring too little it defects forever | No |
| 7 | Herb Weiner | Tit for Tat, but forgives now and then | No |
| 8 | Paul Harrington | Tit for Tat for 36 rounds, defects on the 37th, then tries again now and then | **Yes** |

Almost all of them start from Tit for Tat and add something to it, but the original stayed in front. The rankings are the original ones from 1980, as reported in [a 2025 study](https://arxiv.org/html/2510.15438v1) that reran the tournament with the original programs: Tit for Tat still wins, while a few of the others change places. The descriptions come from the [Axelrod library](https://github.com/Axelrod-Python/Axelrod), which rewrote those programs in Python.

### What the top ones have in common

The first trait can be read straight off the ranking: **they never defect first**. That holds for 14 of the top 15, the exception being Harrington. Among the bottom 15 there is only one.

The others are the qualities Axelrod used to explain Tit for Tat's success.

- **It reacts.** If you betray it, it responds right away.
- **It forgives.** If you go back to cooperating, so does it.
- **It's clear.** You quickly understand how it thinks, and so you understand that it pays to cooperate. No overthinking.
- **It isn't envious.** It doesn't try to score more points than the other player. In fact, as long as nobody makes a wrong move, it simply can't: the best it can do is draw. It won two tournaments without beating anyone.

### Why the others didn't work

- **The ones that pushed their luck.** Some programs defected every now and then, to see how the other would react. A few fell for it, but most of the time trust broke down and they lost out too.
- **The ones that didn't forgive.** Those that punished a defection too harshly scored less than Tit for Tat, which hits back and is immediately ready to start over.
- **The ones that were too nice.** Tit for Two Tats lets the first defection go and only responds to the second in a row. Had anyone entered it in the first tournament, it would have won. The biologist John Maynard Smith entered it in the second, and it came 24th. In the meantime, someone had figured out that nice players can be taken advantage of.

## Choosing who to play with

The very same Tit for Tat can lose or win by a landslide, depending on who's around it.

Let's take a group of ten, where everyone plays a 200-round match against everyone else. The bad guys are Always Defect, the good guys are Tit for Tat. These are the points each of them has at the end.

| Good guys in the group | Points per good guy | Points per bad guy |
|---|---:|---:|
| 1 in 10 | 1,791 | 1,804 |
| 2 in 10 | 2,192 | 1,808 |
| 3 in 10 | 2,593 | 1,812 |
| 5 in 10 | 3,395 | 1,820 |
| 7 in 10 | 4,197 | 1,828 |
| 9 in 10 | 4,999 | 1,836 |

Alone among nine bad guys, Tit for Tat loses. In the first round it cooperates with everyone, everyone screws it over, and it never gets those points back. But all it takes is two good guys and they move into the lead, because when they play each other they score 600 points each. From there on, every good guy who replaces a bad one is worth 401 points to the other good guys and 4 to the bad ones.

In every row Tit for Tat plays exactly the same way. The only thing that changes is who's around it.

Good doesn't mean naive, though. If the other Tit for Tats were replaced by Always Cooperates, ours would score the same points, but the bad guys would always be in the lead, because they take 1,000 points off every naive player.

Why should ours care, if its points don't change? Because among naive players it would pay for it to defect too. With eight naive players and one bad guy it would go from 4,999 points to 8,200. If the naive players were Tit for Tats instead, it would drop to 1,832.

In a tournament you get the opponents you get. In life, at least in part, we can choose them, and it pays to choose carefully: if everyone around me defects, behaving well isn't enough. That's why I believe that **choosing who you deal with is one of the highest forms of self-respect**.

## When someone makes a "mistake"

Even among well-chosen people, mistakes happen. We misunderstand each other, we reply in a hurry, we send the message to the wrong person.

So far nobody has ever made a wrong move. Below, instead, two Tit for Tats are playing, so two good guys, and every now and then a move comes out backwards: one meant to cooperate and defects instead, or vice versa.

<figure id="pf-eco" class="pf">
  <div class="pf-heading"><strong>Two Tit for Tats that make mistakes</strong><span>Simulated match</span></div>
  <div class="pf-body" hidden>
    <div class="pf-controls"></div>
    <div class="pf-moves"><canvas role="img" aria-label="The moves of a match"></canvas></div>
    <div class="pf-key"><span><i class="c"></i>cooperates</span><span><i class="d"></i>defects</span><span><i class="e"></i>wrong move</span></div>
    <div class="pf-results" aria-live="polite" aria-atomic="true"></div>
  </div>
  <div class="pf-fallback">After a single mistake, two Tit for Tats take turns defecting and drop from 3 to 2.5 points per round. The interactive version requires JavaScript.</div>
  <figcaption>I picked the opening match myself, because a bit of everything happens in it. “Replay” draws new mistakes.</figcaption>
</figure>

At first they cooperate happily. Then one makes a mistake, the other hits back, the first hits back in turn, and from there on they take turns betraying each other. That's the checkerboard in the chart. Another mistake can put everything right again, or leave them both defecting in every round.

Neither of them has turned bad. Tit for Tat does forgive, but only after hitting back, and if the other one does the same they never get out of it. Without mistakes they would score 600 points each. With one wrong move in a hundred they drop to about 490 on average, with one in twenty to about 460.

To break the chain, all it takes is for someone to let it go every now and then. Generous TFT forgives one defection in ten, and with one wrong move in twenty two Generous players still score about 535 points each.

### The dose of forgiveness

Forgiving now and then helps, but if you forgive too much someone will take advantage of it. What remains is to work out how much, which for a pharmacist is a rather familiar question.

<figure id="pf-dose" class="pf">
  <div class="pf-heading"><strong>The dose of forgiveness</strong><span>Expected values</span></div>
  <div class="pf-body" hidden>
    <div class="pf-controls"></div>
    <div class="pf-plot"><canvas role="img" aria-label="Points per round as a function of the probability of forgiving"></canvas></div>
    <div class="pf-results" aria-live="polite" aria-atomic="true"></div>
  </div>
  <div class="pf-fallback">With 5% of moves going wrong, forgiving one defection in ten raises the average between generous players from 2.29 to 2.68 points per round. A defector among them scores 1.68. The interactive version requires JavaScript.</div>
  <figcaption>The dose is the probability that a Generous TFT forgives a defection. The circle marks the point beyond which, in a world of generous players, it pays to always defect.</figcaption>
</figure>

The green line is the benefit: the points two generous players score with each other, with one wrong move in twenty. The red line is the toxicity: the points of an Always Defect that has ended up among them. Here they are counted per round, so 3 means always cooperating.

A small dose already does a good part of the job. Without forgiveness the two score 2.29 points per round, forgiving one defection in ten they score 2.68. With one in three, more than triple the dose, they get to 2.86.

For whoever takes advantage of it, on the other hand, every increase in the dose pays as much as the one before. Beyond 46%, always defecting pays more than being generous.

The dashed line is a lower threshold, one in three. If I betray you just once I gain 2 points, because I get 5 instead of 3. If you make me pay for it in the next round I lose 3, because I get 0 instead of 3. But if you forgive me more than one time in three, on average it pays for me to try. It's the dose of [Nowak and Sigmund](https://doi.org/10.1038/355250a0)'s *Generous Tit for Tat*.

The 46% and the one in three hold for this game, not for people. Change the points or how often mistakes happen and the thresholds move. What remains is that there is a threshold.

So it pays to forgive every now and then, but not so often that someone can count on it.

## If only we were good

Here I'd like to open up a more general reflection. I put "mistake" in quotation marks because there are mistakes made in good faith and mistakes made in bad faith.

It seems absolutely obvious to me that "evil" exists. I think it's inevitable that, even by pure chance, some ~~asshole~~ charmer gets born. And however small the probability of one being born may be, with eight billion of us around we'll have quite an assortment of charmers.

This is why I find rather unworkable all the ideologies that, at some point in the argument, assume that if only [insert condition], then the world would be just.

If money didn't exist there would be no inequality and we'd all be *comrades*. Now, in the pasta and olive oil example there was no money, and I could still have got the others to give me the pasta and the legumes, and kept the oil for myself.

I have the same doubts when I hear that as long as there is even a single case of femicide, it means the whole system is corrupt. That the way a society is organised can affect the probability of someone killing their partner seems absolutely reasonable to me. That there is a way of organising it that brings this probability down to zero seems much less reasonable. (This, how much small numbers fluctuate, the pyramid of violence and pyramids of various kinds are for another post.)

So what I want to know about a system is how well it works **once we accept that charmers exist**, how much damage they can do and, above all, how much it pays to be one.

After all, if only we were all good, we could easily have done without Tit for Tat.

*Always Cooperate* would have been enough.

{% raw %}
<script>
/* «Tit for Tat»: motore e figure. Nessuna libreria oltre a Chart.js, che il blog ha già. */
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
    gtft: ['Generous TFT', copia(0, 0.1)],
    grim: ['Grudger', { s0: 0, p: [1, 0], poi: (s, io, tu) => s || !tu ? 1 : 0 }],
    pav: ['Pavlov', ricorda([1, 0, 0, 1])],
    stft: ['Suspicious TFT', copia(1, 0)],
    rand: ['Random', fissa(0.5)],
    allc: ['Always Cooperate', fissa(1)],
    alld: ['Always Defect', fissa(0)],
    // Press e Dyson: estorsiva con rapporto 3, generosa con rapporto 2 (la ZDGTFT-2 di Stewart e Plotkin)
    zde: ['Extortionate ZD', ricorda([9 / 13, 0, 7 / 13, 0])],
    zdg: ['Generous ZD', ricorda([1, 1 / 8, 1, 1 / 4])]
  };
  const TUTTE = Object.keys(STRATEGIE);
  const nome = id => STRATEGIE[id][0];
  const automa = id => STRATEGIE[id][1];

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

  if (typeof document === 'undefined') {   // per i test con Node
    module.exports = { STRATEGIE, TUTTE, automa, attesi, partita, copia, fissa };
    return;
  }

  /* ----------------------------------------------------------------- le figure */
  document.addEventListener('DOMContentLoaded', () => {
    const prima = document.querySelector('figure.pf');
    if (!prima) return;
    const num = (x, d = 2) => x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    const colore = {}, ridisegna = [];

    function tema() {
      const css = getComputedStyle(prima);
      for (const k of ['ink', 'muted', 'grid', 'paper', 'tf2t', 'tra'])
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
          v[c.name] = c.type === 'range' ? c.valueAsNumber : c.value;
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

    function opzioni(x, y, tooltip) {
      const { ink, muted, grid, paper } = colore;
      return {
        animation: false, responsive: true, maintainAspectRatio: false, locale: 'en-US',
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { type: 'linear', border: { color: grid }, grid: { color: grid }, ...x,
            ticks: { color: muted, maxRotation: 0, autoSkipPadding: 14, ...(x.ticks || {}) },
            title: { display: true, color: muted, text: x.testo } },
          y: { border: { display: false }, grid: { color: grid }, ...y,
            ticks: { color: muted, ...(y.ticks || {}) }, title: { display: true, color: muted, text: y.testo } }
        },
        plugins: {
          legend: { position: 'bottom', onClick: null,
            labels: { color: ink, padding: 14, usePointStyle: true, pointStyle: 'line', pointStyleWidth: 26, generateLabels: tratteggi } },
          tooltip: { backgroundColor: ink, titleColor: paper, bodyColor: paper, boxPadding: 4, ...tooltip }
        }
      };
    }
    const linea = (label, data, color, altro = {}) => ({ label, data, borderColor: color, backgroundColor: color,
      borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 4, ...altro });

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
        elenco('a', 'First player (top)', TUTTE, a) + elenco('b', 'Second player (bottom)', TUTTE, b) +
        cursore('errori', 'Wrong moves', 0, 10, errori) + '<button type="button" class="pf-again">Replay</button>',
        { errori: x => x + '%' },
        (v, ui) => {
          const p = partita(automa(v.a), automa(v.b), TURNI, v.errori / 100, seme + ui.seme * 7919);
          strisce(ui.trova('canvas'), p.mosse);
          // senza errori e senza monete in gioco la partita è sempre la stessa: il pulsante si spegne
          ui.trova('.pf-again').disabled = !v.errori && ![v.a, v.b].some(k => automa(k).p.some(q => q > 0 && q < 1));
          ui.trova('canvas').setAttribute('aria-label',
            `${nome(v.a)} versus ${nome(v.b)}, ${TURNI} rounds: ${p.a} to ${p.b}`);
          ui.esito([
            ['First player', p.a + ' points', nome(v.a)],
            ['Second player', p.b + ' points', nome(v.b)],
            ['Head to head', p.a === p.b ? 'Draw' : (p.a > p.b ? 'First' : 'Second') + ' player wins',
              p.a === p.b ? '' : 'by ' + Math.abs(p.a - p.b) + ' points'],
            ['Combined points', (p.a + p.b).toLocaleString('en-US'), 'out of ' + (6 * TURNI).toLocaleString('en-US') + ' possible']
          ]);
        });
      if (fai && window.ResizeObserver) {
        const tela = document.querySelector(`#pf-${id} .pf-moves`);
        let larga = tela.clientWidth;
        new ResizeObserver(() => { if (tela.clientWidth !== larga) { larga = tela.clientWidth; fai(); } }).observe(tela);
      }
    }

    /* --------------------------------------------------------------------- dose */
    function figuraDose() {
      const G = Array.from({ length: 61 }, (_, i) => i / 100);
      let curve = null, segni = {};
      pannello('dose',
        cursore('dose', 'Defections forgiven', 0, 60, 10) + cursore('errori', 'Wrong moves', 1, 10, 5),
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
            ['Between generous players', num(segni.bene), 'points per round'],
            ['A defector among them', num(segni.male), 'points per round'],
            ['A one-off defection', (netto > 0 ? '+' : '−') + num(Math.abs(netto)) + ' points', netto > 0 ? 'pays off' : 'does not pay'],
            ['Always defecting pays', 'beyond ' + num(curve.incrocio[0], 0) + '%', 'of defections forgiven']
          ]);
          ui.disegna({ datasets: [
            linea('Between generous players (benefit)', G.map((g, i) => ({ x: i, y: curve.bene[i] })), colore.tf2t),
            linea('A defector among them (toxicity)', G.map((g, i) => ({ x: i, y: curve.male[i] })), colore.tra)
          ] }, opzioni(
            { min: 0, max: 60, testo: 'defections forgiven', ticks: { stepSize: 10, callback: x => x + '%' } },
            { min: 1, max: 4, testo: 'points per round', ticks: { stepSize: 0.5 } },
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
            etichetta(ctx, 'one in three', x.getPixelForValue(100 / 3) + 6, r.bottom - 12, colore.muted);
            verticale(segni.dose, []);
            punto(segni.incrocio[0], segni.incrocio[1], colore.ink, false);
            punto(segni.dose, segni.bene, colore.tf2t, true);
            punto(segni.dose, segni.male, colore.tra, true);
          } }]);
        });
    }

    tema();
    figuraPartita('partita', 'tft', 'alld', 0, 1);
    figuraPartita('eco', 'tft', 'tft', 2, 217);
    if (window.Chart) figuraDose();
    new MutationObserver(tema).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', tema);
  });
})();
</script>
{% endraw %}
