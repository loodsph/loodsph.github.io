---
layout: post
title: "Tombola and Python"
seo_title: "Tombola and Python: does the caller's board really win more?"
date: 2026-11-06
categories: [statistica]
tags: [tombola, python, statistics, simulation, probability, statistical tests]
description: "One million games simulated in Python: the caller's board wins more than its fair share because its rows differ from the players' rows, and when it wins, it shares the prize less often."
lang: en
ref: tombola
pixel_icon: "tombola.png"
smooth_image: true
redirect_from:
  - /statistica/2026/11/06/tombola-en.html
image:
  path: /assets/social/tombola-en.png
  width: 1200
  height: 630
---

## Abstract

I have a certain fondness for games that can involve money moving from other people's pockets into mine, and I have always tried to give myself an edge (legitimate or otherwise\[wink\]) in those games. That got me interested in the tricks of the trade and the statistics behind games. Which brings us to tombola, Italy's quintessential Christmas game, a close relative of bingo. I built a little Python program that simulates ordinary tombola, along with several modified versions, to test my theories.

The result: yes, whoever plays the caller's board wins more than their fair share, about one percentage point extra on *ambo* (two numbers in a row) with five participants. It isn't luck: the board is different. Its rows don't look like the players' rows, and when it wins, it shares the prize less often. And in real Christmas games, buying a complete set gives you an advantage over buying individual cards.

<details class="post-section" markdown="1">
<summary markdown="block">

## 1. The raw data

</summary>

Let's start with the numbers. I simulated one million games of tombola under the normal rules: the caller's board against four players, each holding a complete set of six cards. When several cards complete a prize on the same draw, the prize is split equally among them.

For each prize, I measure each participant's **share**: the fraction of the prize (the filthy lucre) they take home on average. In a single game, that means the whole prize if you win alone, half if you tie with one other winner, and nothing if somebody else wins. The share is the average across all games. With five participants and no advantage, everyone should get 20%.

<iframe class="grafico" src="{{ '/assets/grafici/tombola/en/01-quote-5-partecipanti.html' | relative_url }}" title="For ambo, the board takes 21.0%; the players take 19.7–19.8%" loading="lazy" height="480" style="display:block; width:100%; height:480px; border:0; margin:1.5em 0;"></iframe>

At a glance, the bars all look the same. Look at the numbers, though, and the board is slightly ahead on every prize: for ambo it takes 21.03%, while the players get between 19.71% and 19.77%.

But over a million games, some differences always appear, even between identical players. The four players follow the same rules, yet even they don't end up with exactly the same share. Is the board's extra percentage point a real advantage, or just chance?

</details>

<details class="post-section" markdown="1">
<summary markdown="block">

## 2. Fluctuation or advantage?

</summary>

To separate an advantage from simulation noise, I use a statistical test.

### A simulation is a measurement

If I repeat exactly the same simulation, I get a different number. I repeated a 10,000-game simulation 200 times and a 100,000-game simulation 60 times, measuring the board's share of ambo each time.

<iframe class="grafico" src="{{ '/assets/grafici/tombola/en/02-corse-ripetute.html' | relative_url }}" title="With 100,000 games, estimates stay between 20.7% and 21.3%" loading="lazy" height="480" style="display:block; width:100%; height:480px; border:0; margin:1.5em 0;"></iframe>

The center is the same, around 21%, but with 100,000 games the estimates cluster more tightly around it. Put simply, the more games you play, the more precise the measurement.

### How large is the error?

What we want to understand here is how "right" our measurements are. The width of that bell curve can be calculated from a single run. In one game, the board's share is almost always 0 or 1, occasionally ½ or ⅓ (it can miss ambo, win it alone, or share it with other players): values far from the 21% average. The typical distance of individual values from the mean, the standard deviation, is about 38 percentage points.

An example. I have to choose between two jobs, and over the last three months they have paid as follows:

|  | January | February | March | Mean | Standard deviation |
| --- | --- | --- | --- | --- | --- |
| Job&nbsp;A | €1,000 | €1,500 | €2,000 | €1,500 | €408 |
| Job&nbsp;B | €0 | €4,500 | €0 | €1,500 | €2,121 |

The mean is the same, yet the first job is clearly more reliable: each month it is at most €500 away from the mean, while the second never gets closer than €1,500. The standard deviation sums up this difference in a single number.

Here's how to calculate it: for each month, take the distance from the mean, square it, average the squares, and finally take the square root. For job A: (500² + 0² + 500²) / 3 ≈ 166,667, whose square root is €408. For job B: (1,500² + 3,000² + 1,500²) / 3 = 4,500,000, whose square root is €2,121. Squaring prevents deviations below and above the mean from canceling each other out.

In a single game, the board is job B: almost always zero, occasionally everything. That's why its standard deviation, 38 percentage points, is almost twice its 21% mean.

The average over n games fluctuates much less, and the formula tells us by how much:

$$
\text{standard error} = \frac{\text{standard deviation}}{\sqrt{n}}
$$

With 10,000 games, this is 38 / 100 = 0.38 percentage points, exactly the width of the bell curve for the 10,000-game runs. With my million games, it is 38 / 1,000 = 0.038 points.

It follows that 200 runs of 10,000 games are worth as much as one run of 2 million. The average of the 200 averages is the average of all the games, and the error falls to 0.38 / √200 ≈ 0.027 points: the same as 38 / √2,000,000. Only what you see changes. The 200 runs show the noise directly, through the width of the bell curve; the single run gives one number, and the noise is calculated from the formula.

There is one condition: different seeds. With the same seed, you replay the same 10,000 games 200 times.

What you are measuring also matters. In my code, cards are regenerated for every game, so the average applies to cards in general. If a run kept the same cards throughout, its games would still be independent, because each draw sequence is new. But the average would measure the advantage of that particular card configuration, rather than all configurations: to generalize, you would need many different configurations, and then the number that matters is the number of configurations, not games.

Roughly speaking, the standard error is "how much error we usually expect." So measurements too far from the expected value make us suspicious. But how far is too far? The standard error itself is the yardstick. If we expect 2 in the absence of an advantage, with a standard error of 0.5, and measure 3, we are 1 away from the expected value: that is, (3 − 2) / 0.5 = 2 standard errors.

> **Is the coin biased?**
>
> How can I tell whether a coin is biased? If I toss it 100 times, I expect 50 heads and 50 tails, but in real life it rarely comes out exactly 50–50. In fact, even a perfect coin gives exactly 50 heads only 8 times out of 100. A few extra or missing heads are normal, not evidence of anything.
>
> How much does it fluctuate? A single toss is worth 1 (heads) or 0 (tails): mean ½, standard deviation ½. Over 100 tosses, the standard error is 0.5 / √100 = 0.05, or 5 percentage points: 5 heads out of 100. So, with a fair coin:
>
> - **55 heads** is 1 standard error. A deviation at least this large happens 37 times out of 100: no reason for suspicion.
> - **60 heads** is 2 standard errors. This happens about 6 times out of 100: we start getting suspicious.
> - **65 heads** is 3 standard errors. This happens 3 or 4 times out of 1,000: a very suspicious coin.
>
> What if the coin were only slightly biased, with a 55% chance of heads? In 100 tosses, we would expect 55 heads: just one standard error, indistinguishable from a fair coin. A normal coin could easily give 55 heads too. With 10,000 tosses, however, the standard error falls to 0.5 / √10,000 = 0.005, or half a percentage point, while the deviation stays at 5 points: 10 standard errors, impossible to miss. More tosses don't change the bias, but they shrink the noise until the bias becomes visible. That's also why, in tombola, detecting the smallest advantages, just a few tenths of a percentage point, takes a million games.

### The test

If the board had no advantage, its estimated share would fall close to 20%, within a couple of standard errors. So we count how many standard errors separate the estimate from 20%:

$$
z = \frac{\text{estimated share} - \text{fair share}}{\text{standard error}}
$$

For ambo with 5 participants: z = (21.03 − 20) / 0.038 ≈ 27. By chance alone, a deviation beyond 1.96 standard errors in either direction (\|z\| > 1.96) occurs only 5 times out of 100. Twenty-seven practically never happens.

### Fifteen comparisons, not one

That 5% applies to a single test. Think of blood tests: reference ranges cover 95% of healthy people. If the tests were independent, a healthy person taking a panel of 20 tests would have roughly a two-in-three chance of at least one result outside the range (1 − 0.95²⁰ ≈ 64%). In reality, the tests are partly correlated, but the problem remains.

Here there are fifteen comparisons: five prizes, with 3, 5, and 7 participants. I chose them before looking at the results. With fifteen comparisons, the corrected threshold rises from 1.96 to **2.94**: this is called the Bonferroni correction.

### The result

<iframe class="grafico" src="{{ '/assets/grafici/tombola/en/03-quindici-confronti.html' | relative_url }}" title="14 of 15 results remain above zero even with the corrected threshold" loading="lazy" height="480" style="display:block; width:100%; height:480px; border:0; margin:1.5em 0;"></iframe>

| Participants | Ambo | Terno | Quaderna | Cinquina | Tombola |
| --- | --- | --- | --- | --- | --- |
| 3 | 8.4 | 7.7 | 6.1 | 5.2 | **1.4** |
| 5 | 26.8 | 15.9 | 11.1 | 9.2 | 4.8 |
| 7 | 37.3 | 21.2 | 15.8 | 10.8 | 6.8 |

*The z value for each comparison, with one million games per row. The only value below the 2.94 threshold is in bold.*

Fourteen out of fifteen comparisons clear the threshold. The board has an advantage on almost every prize, and the advantage is larger for ambo and with more participants. The fifteenth is tombola with 3 participants: +0.07 points, z = 1.4, below even the ordinary threshold.

### Not detected doesn't mean absent

Does this mean there is no advantage for tombola with 3 participants? No. In the lab, an impurity "not detected" by an insensitive method isn't absent: it is below the detection limit.

To measure the sensitivity of my experiment, I repeated the same simulations with an independent engine and 4 million games, four times as many. These are the short dashes in the chart. The two simulations agree on all fifteen values: the largest discrepancy is 1.6 standard errors.

The more precise replication also detects the advantage for tombola with 3 participants: +0.14 ± 0.05 points (95% interval), z ≈ 6. My +0.07 falls outside that interval, but the two estimates are compatible: their difference, 0.07 points, amounts to 1.4 standard errors. My value happened to come out a little low.

The issue is statistical power. An effect of around 0.13 points, with the error from a million games, clears the 2.94 threshold only half the time. Detecting it four times out of five takes about 2 million games. The replication detects the advantage; my million games weren't enough to detect it at the chosen threshold.

### Three checks

- **No differences between players emerge at the precision achieved.** Across all prizes, the largest difference between player 1 and player 2 is 1.9 standard errors. The result is consistent with the symmetry predicted by the model.
- **With 2 participants, every prize splits 50–50**, within ±0.1 points (maximum z: 1.3).
- **The result is reproducible.** With the same seed, running the code on another machine produces exactly the same sums.

</details>

<details class="post-section" markdown="1">
<summary markdown="block">

## 3. How the simulation works

</summary>

This section essentially explains the rules of tombola. I've included it for the sake of methodology, but if you already know the game, it's very skippable.

### The caller's board

The board contains all 90 numbers in nine rows of ten, divided into six cards of three rows and five columns. Whoever holds the board plays those six cards and gets the privilege of calling the numbers out loud.

<iframe class="grafico" src="{{ '/assets/grafici/tombola/en/04-tabellone.html' | relative_url }}" title="Each row on a board card contains five consecutive numbers" loading="lazy" height="480" style="display:block; width:100%; height:480px; border:0; margin:1.5em 0;"></iframe>

One detail that will come in handy: each row on a board card contains five consecutive numbers, all or almost all in the same tens group.

### The players' cards

A card has three rows and nine columns. The first column contains numbers from 1 to 9, the second from 10 to 19, and so on up to the last, which runs from 80 to 90. Here is a card produced by the generator:

<table class="cartella" aria-label="Example card: three rows, nine columns, fifteen numbers">
<tr><td></td><td>18</td><td>25</td><td>32</td><td></td><td>52</td><td>63</td><td></td><td></td></tr>
<tr><td>1</td><td></td><td>28</td><td></td><td>44</td><td>59</td><td></td><td></td><td>85</td></tr>
<tr><td>3</td><td></td><td></td><td></td><td>45</td><td></td><td>68</td><td>70</td><td>86</td></tr>
</table>

There are four rules:

- each row has five numbers, in five different columns;
- each column on a card has one or two numbers, never zero (some editions allow three numbers per column: I check those in section 9);
- numbers in each column increase from top to bottom;
- cards are sold in sets of six that together contain each of the 90 numbers exactly once.

A card row therefore contains at most one number from each tens group. This is the opposite of the board, where a row lies almost entirely within a single tens group.

### How the cards are generated

The generator builds a set in five steps, each enforcing a rule:

1. It gives every card one number per column, so no column is empty.
2. It distributes each column's remaining numbers to different cards, so no column has more than two numbers.
3. It assigns each new column to the cards with the fewest numbers, so they all reach fifteen.
4. It builds the second row by taking columns that still have two numbers first, so the third row never ends up with two numbers from the same column.
5. In each row, it takes the smallest remaining number in each column, so columns increase from top to bottom.

Of 18,000 generated cards, none breaks a rule. The generator does not sample all valid sets with equal probability, because the first row is chosen with a slight bias. However, a second generator that samples sets uniformly gives very similar results, as section 9 shows.

### Who plays and what they win

In all these simulations, every player has a complete set: six cards containing all 90 numbers, just like the board. This puts everyone on equal footing. Real Christmas games, with a few individual cards, are another story: we get to those in section 8.

Ambo, terno, quaderna, and cinquina mean two, three, four, or five drawn numbers in the same row; tombola means all fifteen numbers on a card. Each prize goes to whoever completes it first. If several cards complete it on the same number, the prize is split equally among them, as specified, for example, in Sisal's [Tombolaccia rules](https://www.sisal.it/content/dam/new-dam/italy/canali/sisal-it/doc-pdf/bingo/regolamenti-sale/Tombolaccia.pdf).

</details>

<details class="post-section" markdown="1">
<summary markdown="block">

## 4. Explanations that don't work

</summary>

The advantage is there. But where does it come from? Before reaching the explanation best supported by the data, I followed two wrong leads.

### Wrong: consecutive numbers

The most common idea is that the board wins because its numbers are "in order": 11, 12, 13, 14, 15. But as far as the universe is concerned, these are pieces of wood. We are the ones assigning them numerical values. The bag doesn't know which piece is called 14 and which is called 15, and no draw order is more likely than any other.

A theorem follows from this. Take any set and relabel its numbers however you like: the probabilities of every prize stay the same, because the bag can't read the labels. But relabeling the numbers can turn the board into any other set. So, taken on its own, **no set is luckier than another**: the board has exactly the same probability of completing ambo, terno, or tombola within a given number of draws as any set of cards.

If consecutive numbers mattered, the board would also win more often in a head-to-head game. It doesn't: with two participants, over a million games, the board takes between 49.97% and 50.06% of each prize. Every difference from 50% falls within the noise (maximum z: 1.3).

For anyone who wants the proof: between any two sets, there is a mapping of the numbers that maps rows to rows and cards to cards. The draw sequence is a uniformly random permutation of the 90 numbers, and a uniform permutation stays uniform when the numbers are relabeled. So the times at which prizes are completed have the same distribution for every set.

The consequence matters. The advantage cannot come from the board itself. It can only come from how the sets in play overlap with one another, which is the route explored in sections 5 and 6.

### Wrong again (though less badly): unequal columns

At first, I thought the difference came from the composition of the cards. The first column has 9 numbers (1 to 9), the middle columns have 10, and the last has 11 (80 to 90). The board, meanwhile, is divided into equal blocks.

To test this, I added the `cartelle_originali=False` option to the code: 90 moves into the first column, alongside 1–9, giving every column 10 numbers. Then I reran the same simulations.

<iframe class="grafico" src="{{ '/assets/grafici/tombola/en/05-colonne-bilanciate.html' | relative_url }}" title="The advantage remains with balanced columns" loading="lazy" height="480" style="display:block; width:100%; height:480px; border:0; margin:1.5em 0;"></iframe>

The fifteen points lie close to the diagonal: the board's advantage remains with balanced columns. No difference exceeds the 2.94 threshold for fifteen comparisons; the largest, for cinquina with 5 participants, is 0.14 points (2.4 standard errors).

Failing to clear the threshold doesn't mean the effect is zero, though. Averaged over the fifteen differences, balanced columns remove 0.03 ± 0.015 points: a small effect that the data don't rule out, and perhaps suggest. The conclusion that holds up is that column composition doesn't explain the advantage: at most, it explains a small part, around 0.05 points on average, against advantages ranging from 0.2 to 1.3 points.

</details>

<details class="post-section" markdown="1">
<summary markdown="block">

## 5. Ambo and the art of not sharing

</summary>

There are two ways to take more than your fair share. The first is to finish first more often than everyone else. The second is to share less often when you finish first alongside somebody else. For ambo, the first route is closed to everyone, and this can be proved. Now, you might say, "No ~~shit~~ kidding." Yet it isn't that obvious: starting from the absolute basics can take you a long way.

### A second theorem (the crucial one)

Suppose k numbers have been drawn and nobody has made ambo yet. Then every participant has those k numbers in k different rows, one per row. Each of those rows contains 4 other numbers, and drawing any one of them completes ambo. So there are 4k winning numbers among the 90 − k left in the bag:

$$
P(\text{ambo on the next draw}) = \frac{4k}{90 - k}
$$

After 10 numbers, that's 40 out of 80: a one-in-two chance. There is **nothing about the layout of the cards** in the formula. It applies equally to the board and every player, draw after draw. As long as nobody has made ambo, everyone has the same probability of completing it with the next number; therefore everyone has the same probability of being among the ambo winners. In the simulations, the board is among the ambo winners in 25.11% of games, and the players in 25.10%.

At first, I gave every winner a full point, even in a tie, and compared each participant's points with the total points awarded. With that scoring system, ambo showed no advantage. That was no coincidence: if everyone has the same probability of being among the winners, everyone also has the same share of the points awarded, exactly 1/N.

It helps to distinguish three measurements, all of which appear in this article. If I is 1 when a participant is among the winners and 0 otherwise, and K is the number of winners:

- **how often they are among the winners**: E\[I\], the 25.1% in the table below;
- **what share of the points awarded they receive**, with one full point per winner: approximately E\[I\] / E\[K\], my original scoring;
- **what share of the prize they take home** when ties split the prize: E\[I / K\], the share used throughout the rest of this article.

For ambo, the first two are equal for everyone, by the second theorem. The third isn't.

With two participants, the theorem goes further. If both finish first with the same probability and split the prize equally when they tie, each gets exactly 50%. In my data, the board gets 50.04% (z = 0.8).

### Winning alone

So where does the board's 21.03% with 5 participants come from? The second route. The board finishes first just as often as everyone else, but shares less often:

| Ambo, 5 participants | Board | Player (average) |
| --- | --- | --- |
| Among the winners | 25.1% | 25.1% |
| Shares ambo | 7.6% | 10.0% |
| Share | 21.03% | 19.74% |

*First row: replication with the vectorized engine, 1,000,000 games. Other rows: tombola.py, seed 2005.*

In a million games, the board shared ambo 76,285 times, each player around 99,700. A two-way tie costs half an ambo prize. The difference in ties, 2.3 points, is therefore worth about 1.2 points of prize share: almost the entire 1.3-point gap between the board and a player. The rest comes from three-way ties, which cost two-thirds of the prize.

<iframe class="grafico" src="{{ '/assets/grafici/tombola/en/06-pareggi-ambo.html' | relative_url }}" title="The board shares ambo less often than the players" loading="lazy" height="480" style="display:block; width:100%; height:480px; border:0; margin:1.5em 0;"></iframe>

With two participants, every tie involves both of them, so the bars must be equal. With more participants, a gap opens and grows: 1.4 points with 3 participants, 2.3 with 5, and 2.7 with 7.

### What about the other prizes?

For terno, quaderna, cinquina, and tombola, the theorem doesn't apply, and the board uses both routes. It finishes first slightly more often: for terno, it is among the winners in 22.47% of games, against 22.14% for the players. And it shares less: with 5 participants, it shares terno in 3.5% of games, while the players share it in 4.4%.

The real question remains: why does the board share less? Briefly, because the players' rows resemble one another, while the board's don't. That's the mechanism explored in the next section.

</details>

<details class="post-section" markdown="1">
<summary markdown="block">

## 6. Why: rows that look alike

</summary>

My first hypothesis was that players have cards that are more similar to one another, and therefore "compete more." Here I put it to the test.

### The rows

A board row contains five consecutive numbers, all or almost all in the same tens group: 11, 12, 13, 14, 15. A card row has at most one number per tens group: 1, 28, 44, 59, 85. Two players build their rows by the same rule, so they often end up with the same pair of numbers in a row. I call this a **shared pair**.

On average, two players have 9.2 shared pairs. The board and a player have 1.2. Not zero, because 8 of the board's 18 rows extend into the next tens group: in the row 16–20, the pair 17–20 can also appear in a player-card row.

### From similarity to ties

If two participants have the same pair in a row, drawing those two numbers gives them ambo at the same time, and they split the prize. More shared pairs mean more opportunities to tie. This isn't the only way to tie: different pairs can tie too, when the same number completes two different rows (with 1 and 23 already drawn, 12 completes both 1–12 and 12–23). Shared pairs are therefore a simple indicator of similarity between two sets, rather than the entire mechanism.

The players resemble one another, so they often tie with each other. The board resembles nobody very much: when it makes ambo, it does so alone more often. That's what we saw in section 5. Unlike the two theorems, the claim that similarity itself produces the difference hasn't been proved: the next three experiments put it to the test.

### First test: remove shared pairs

I had already run the most direct test with my original code. With the `ambi_controllati=True` option, the program builds cards in which no two participants, including the board, have any shared pairs. With 5 participants, awarding one full point to each winner and dividing by the total points awarded, the board received:

| 5 participants, one full point per winner | Ambo | Terno | Quaderna | Cinquina | Tombola |
| --- | --- | --- | --- | --- | --- |
| Normal cards | 19.99% | 20.26% | 20.17% | 20.20% | 20.13% |
| No shared pairs | 20.04% | 20.04% | 19.96% | 19.94% | 20.07% |

*My original code (the repository's `prima_versione/` folder), 1,000,000 games each. Percentage of points awarded, with one full point per winner: the fair share is 20%.*

For terno, quaderna, and cinquina, no advantage emerges at the precision achieved. Ambo is equal anyway under the second theorem when every winner gets a full point and the result is normalized by the total points awarded.

I repeated the test with the vectorized engine and the prize share with split ties, the measure used throughout the rest of the article, using the original generator: 7,577 groups of cards, 757,700 games, with errors calculated across groups. Without shared pairs, no advantage emerges even for ambo at the precision achieved: +0.01 points, compared with +1.01 for normal cards. For the other prizes, it stays within the noise: the highest value is +0.09 points for tombola, at 2.1 standard errors.

This test does have a limitation. To remove shared pairs, the generator swaps numbers between rows, and in 59% of cards the columns no longer increase from top to bottom. So it changes more than just shared pairs.

### Second test: the dose

If this is the mechanism, the advantage should shrink as the board becomes more like the players' cards. I took the board and swapped random pairs of numbers, using new swaps in every game: 2 swaps, 5, 10, 20, 40, all the way to a full shuffle. More swaps mean more shared pairs with the players.

<iframe class="grafico" src="{{ '/assets/grafici/tombola/en/07-dose.html' | relative_url }}" title="The more the board resembles the players' cards, the smaller its advantage" loading="lazy" height="480" style="display:block; width:100%; height:480px; border:0; margin:1.5em 0;"></iframe>

For ambo, the points lie on a straight line within the error: each additional shared pair costs the board 0.13 percentage points. For terno, the trend is the same, around 0.08 points per pair, but the points deviate from the line more than noise can explain.

Extending the lines to 9.2, the similarity between two players, brings the advantage close to zero: +0.02 points for ambo, −0.01 for terno. This is an extrapolation beyond the last simulated point (8.1), though. And the swaps don't just change shared pairs; they change other properties of the board as well. The chart shows a strong relationship, not a law. Shared pairs are themselves estimated, over 3,000 comparisons per point, with an error between 0.02 and 0.05.

### Tombola: cards matter, not rows

Tombola doesn't depend on rows: you need all fifteen numbers on a card. To understand what matters, I built three board variants, generated afresh for every game:

- **reshuffled rows**: the same six cards, meaning the same fifteen numbers per card, but with rows randomly rearranged within each card;
- **regrouped cards**: the same eighteen rows, randomly grouped into six cards;
- **fully shuffled**: all 90 numbers distributed at random.

| Advantage in percentage points, 5 participants | Ambo | Terno | Tombola | Shared pairs | Shared pairs within cards |
| --- | --- | --- | --- | --- | --- |
| Board | +1.01 | +0.63 | +0.23 | 1.2 | 89 |
| Reshuffled rows | +0.37 | +0.21 | +0.22 | 6.6 | 90 |
| Regrouped cards | +1.02 | +0.63 | +0.21 | 1.2 | 90 |
| Fully shuffled | +0.13 | +0.07 | +0.01 | 8.1 | 99 |
| *Two players compared* |  |  |  | *9.2* | *101* |

*Vectorized engine using the rules of tombola.py, 2,000,000 games per row, standard error 0.02 points.*

Reshuffling rows within cards greatly reduces the advantage for ambo and terno, while no difference in tombola emerges at the precision achieved. Regrouping the same rows into new cards produces no detectable differences in the prizes shown. With everything shuffled, the tombola advantage is consistent with zero.

For tombola, the similarity that matters is measured at card level: how many pairs of numbers two participants have together on a card. The board shares 89 such pairs with a player; two players share 101. A board card consists of three blocks of nearby numbers, such as 1–5, 11–15, and 21–25, covering only three columns; a player's card has numbers in all nine columns, just like the other players' cards.

### Putting it together

The board isn't luckier (first theorem), and it doesn't finish first more often for ambo (second theorem): both statements are proved. The rest is the explanation best supported by the data. The board is different: its rows and cards bear little resemblance to the players' rows and cards, while the players resemble one another. When players finish together, they split the prize; the board usually keeps it.

Three tests point in this direction, but each changes something besides similarity: this is a well-supported explanation, not a theorem.

</details>

<details class="post-section" markdown="1">
<summary markdown="block">

## 7. More players, more advantage?

</summary>

At first, I thought the difference was proportional to the number of players. I reran the simulations with between 2 and 20 participants. The answer depends on how you measure the advantage.

<iframe class="grafico" src="{{ '/assets/grafici/tombola/en/08-partecipanti.html' | relative_url }}" title="In percentage points the advantage slows down; in relative terms it keeps growing" loading="lazy" height="480" style="display:block; width:100%; height:480px; border:0; margin:1.5em 0;"></iframe>

**In percentage points**, the advantage grows quickly from 2 to 5 participants, then slows. From terno onward, it seems to level off: with either 10 or 20 participants, terno is worth about 0.85 points and tombola about 0.25. Ambo keeps climbing, but more and more slowly: 1.06 points with 5 participants, 1.50 with 10, and 2.11 with 20.

**Relative to the fair share**, the picture changes. With 5 participants, the board takes 5% more than its fair share of ambo; with 10, 15%; with 20, 42%. For terno: 3%, 8%, 17%. Here the growth really is roughly proportional to the number of participants.

My million-game runs with 3, 5, and 7 participants give the same values within the error. For example, with 7 participants, +1.27 points for ambo versus +1.32 in the replication.

### Why growth slows in percentage points

Each additional player is another opponent who often ties with the other players and hardly ever with the board. Suppose every opponent beyond the first adds a fixed amount of relative advantage: with just one opponent, there is no other player for them to tie with, and the advantage is zero. Meanwhile, the fair share, 1/N, shrinks. Putting the two together:

$$
\text{advantage in percentage points} \approx c \left(1 - \frac{2}{N}\right)
$$

This formula is an approximation, not a law: it follows from the assumption above, and I compare it with the simulations. It describes terno and tombola well, with c around 1 point and 0.3 points respectively; quaderna and cinquina less well; and ambo not at all, because the advantage per opponent grows with the number of participants. And the simulations only go up to 20 participants: they don't establish an actual ceiling.

For whoever holds the board, the relative advantage matters: it tells you the return on each euro put into the prize. With complete sets for everyone, each extra player increases that return, even if the gap in percentage points seems to stand still. But complete sets for everyone are the equal-footing scenario. Real Christmas games work differently, as we'll see next.

</details>

<details class="post-section" markdown="1">
<summary markdown="block">

## 8. Real Christmas games

</summary>

So far, everyone has had a complete set. That's not how it works at Christmas: there's the board, and around the table there are individual cards, one or two per person, taken from a box. I simulated this scenario: the board against 6, 12, 24, or 48 cards drawn at random from a box of 8 sets, meaning 48 cards. The number of cards matters, not the number of people, because prizes are split per card.

To compare different situations, I use the **return per euro**: how much comes back, on average, for each euro spent. I assume the board costs as much as six cards, all the money collected goes into prizes, and the prize pool is divided into increasing amounts, for example ambo 10%, terno 15%, quaderna 20%, cinquina 25%, tombola 30%. In a fair game, each euro returns one euro.

<iframe class="grafico" src="{{ '/assets/grafici/tombola/en/09-cartelle-sciolte.html' | relative_url }}" title="The board or a complete set in its place: returns are similar against a few individual cards" loading="lazy" height="480" style="display:block; width:100%; height:480px; border:0; margin:1.5em 0;"></iframe>

The board earns 6.7% with 6 opposing cards in play and 5.1% with 48. But the gray line says something I didn't expect: against 6 cards, any complete set held by a player in place of the board earns as much as the board, within the error: +6.66% versus +6.70%. These are two alternative scenarios: the board against individual cards, or a complete set in its place. The individual cards pay the price: in the board scenario, with 6 opposing cards each loses 6.7%; with 48, each loses 0.6%.

### Two different advantages

With few opposing cards, the results suggest that most of the advantage comes from having a complete set: six cards that together cover all 90 numbers, exactly once. Individual cards, by contrast, come from different sets and overlap: they may share numbers and rows, so they tie with one another and split prizes. It's the same mechanism as in sections 5 and 6, at another level. A complete set offers an advantage over individual cards; in this scenario, when it replaces the board, its return is almost as high.

### Are two cards enough?

If the complete set's advantage comes from having no numbers in common, a smaller version of it should also apply to fewer cards. I tested this by comparing a player holding k cards with no numbers in common, taken from the same set, against that same player holding k random cards, with everything else held constant: the same other cards, the same draw sequence. Here the board remains an opponent, even when k = 6 and the player has a complete set. The table has the board and 12 other cards in total; in the random-card comparison, each card comes from a different set. So the source of the cards changes too: there is no box of 8 sets as in the previous chart.

| Player's cards | Return, same set | Return, random | Difference | Distinct numbers, random | Fraction of full-set effect: simulation | Fraction: number count |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0.959 | 0.957 | +0.2 (zero within the error) | 15 | 0 | 0 |
| 2 | 0.976 | 0.958 | +1.9 | 27.5 | 26% | 25% |
| 3 | 0.991 | 0.960 | +3.1 | 37.9 | 43% | 47% |
| 4 | 1.007 | 0.959 | +4.9 | 46.6 | 67% | 67% |
| 5 | 1.021 | 0.959 | +6.2 | 53.8 | 85% | 84% |
| 6 (complete set) | 1.032 | 0.959 | +7.3 | 59.9 | 100% | 100% |

*Return: euros returned on average per euro spent (1 = fair game). Difference: in percentage points of return, with a standard error between 0.04 and 0.09. Vectorized engine with my generator, 5,000,000 games per row, paired comparison. With no numbers in common, k cards cover 15k numbers. Distinct numbers for random cards: expected value, 90 × (1 − (5/6)^k).*

Even just two cards with no numbers in common return almost 2 points more than two random cards. Not a third of the complete-set effect, as I expected, but a quarter. That's because two random cards already have mostly distinct numbers: on average, they share only 2.5. Six random cards, on the other hand, lose 30 numbers to overlap.

The last two columns show that counting the numbers covered closely tracks the simulation. With 2, 4, and 5 cards, they agree within the error; with 3 cards, they differ by 4 points (43% versus 47%, 4 standard errors). Coverage therefore explains much of the effect, but not all of it: the arrangement of numbers into rows and cards matters too, as does their overlap with the opponents' numbers.

It's the same principle as in sections 5 and 6, seen from another angle: cards that resemble one another tend to win together. If they belong to different players, they split the prize. If they belong to the same player, splitting with yourself costs nothing, but you lose coverage: the cards win together or none of them wins. In practice, if you buy two cards, ask for two from the same set.

Returning to the box of 8 sets in the chart, as it empties, the individual cards reassemble into their original sets. When all 48 have been sold, they form 8 complete sets. A complete set replacing the board is then one of nine sets in play, all built the same way: its estimated advantage is consistent with zero (+0.04%, within the error). In the board scenario, however, the board keeps its 5%. That's the geometric advantage from sections 5–7, now visible on its own.

If instead each card comes from a different set, for example from different boxes, the sets never reassemble. The complete-set advantage then persists and adds to the geometric one: with 48 cards, the board reaches 9.6%, and an ordinary set in its place reaches 4.3%.

</details>

## Conclusions (at last)

Whoever holds the board wins more than their share. Not because they're luckier, and on ambo not even because they get there first more often: they split less, because the board's rows and cards bear little resemblance to the players'. The data therefore support the hypothesis I started from: cards that resemble one another tend to win together.

In real Christmas games, the board benefits in two ways. The first applies to any complete set: its six cards have no numbers in common, so they don't waste opportunities by winning together, while individual cards overlap at random. With 10–15 individual cards at the table, this accounts for almost all the advantage: the board returns about 6.5% extra, and an ordinary set in its place returns 5.9%. The second is specific to the board: its rows bear little resemblance to anyone else's. This is the part that remains when all 48 cards have been sold and the sets reassemble: 5%.

In money: with €1 cards and 12 individual cards, the board puts in €6 and gets back €6.39 on average. About forty cents per game: you're not exactly becoming Elon Musk.

<details class="post-section" markdown="1">
<summary markdown="block">

## 9. Methods and limitations

</summary>

### How the estimates are made

Every number in this article is an average over many games. In `tombola.py`, cards are regenerated for each game. The vectorized engine instead draws them from a pool of sets created beforehand with the same generator (150,000 in the article's experiments): conditional on that pool, games remain independent, but the results apply to that pool. To check how much this matters, I repeated the experiments with two independent pools: across 141 comparisons, differences fall within the noise (χ²/df 0.92, maximum discrepancy 2.4 standard errors). No differences between the two pools therefore emerge at the precision achieved.

The standard error is estimated from the sums of values and their squares, game by game, and the tests use the normal approximation, which is more than adequate with hundreds of thousands of games.

I chose the 15 main comparisons (five prizes with 3, 5, and 7 participants) before looking at the results, with the Bonferroni threshold set to 2.94. All results from `tombola.py` can be reproduced exactly: seeds 2002, 2003, 2005, and 2007 for the original columns, and 3003, 3005, and 3007 for the balanced columns.

### Two independent engines

The main simulations come from my code, `tombola.py`: pure Python, taking 5 to 21 minutes for a million games on my Mac. To check them, I repeated them with a second engine, written from scratch under the same rules, that uses NumPy to play thousands of games in parallel. The two engines agree across the 15 comparisons: the largest discrepancy is 1.6 standard errors.

Some experiments exist only in the second engine, because my code doesn't support them: how often each participant finishes first (section 5), the dose and board variants (section 6), the curve from 2 to 20 participants (section 7), and individual cards (section 8). Captions always identify which engine each number comes from.

### The generator

My generator follows the four card rules, but doesn't sample every valid set with equal probability: the first row of each card is slightly biased. To measure the impact, I compared it with an exact sampler that draws every valid set with equal probability.

The exact sampler is based on counting. Each card has 15 numbers in 9 columns, so exactly 6 columns contain two numbers and 3 contain one. A valid set can therefore be built in three steps: choose which columns on which cards contain two numbers (51,672,600 possibilities); choose how each card's numbers are arranged into rows (1,710 valid arrangements, always the same up to a permutation of the columns; the code counts 10,260 because it keeps the six possible row orders separate); distribute each column's numbers among the cards. The number of ways to perform the last step is the same regardless of the earlier choices, so sampling each step uniformly produces a uniformly sampled valid set, without approximations.

Previously, I had used a swap-based generator, a Markov chain that samples uniformly only among the sets it can reach. The exact sampler lets us check it: across seven structural measurements, no differences emerge in the means (maximum discrepancy 1.9 standard errors) or in the distributions at the precision achieved. This check doesn't prove that the chain can reach every set; the comparisons below use the exact sampler directly.

Compared with the exact sampler, across 20 comparisons (five prizes with 3, 5, 7, and 10 participants, a million games each), my generator differs by at most 0.19 points, at 2.8 standard errors: below the 3.02 threshold for 20 comparisons (χ²/df 1.5). The advantage we measure ranges from 0.1 to 1.7 points. The data are consistent with similar advantages for the two generators, without ruling out smaller differences.

### Three numbers per column

Some card editions allow three numbers in the same column. The same counting approach works here too: only the weights change, because a card can have anywhere from zero to three columns containing three numbers. With the exact sampler and a maximum of three numbers per column, a set has an average of 4.3 columns containing three numbers. Across 15 comparisons (five prizes with 3, 5, and 7 participants, a million games each), no differences in the advantage emerge at the precision achieved: the largest discrepancy is 1.5 standard errors (χ²/df 0.88), and the advantage estimates remain positive throughout. With 5 participants, for example, ambo gives +1.02 points with the two-number limit and +0.96 with the three-number limit.

### Limitations

- **Commercial cards.** I reconstructed the four rules myself, and checked the three-numbers-per-column variant above. But I haven't simulated actual commercial sets: they could follow other constraints, or come from a fixed collection of printed sets. This is the one check still missing.
- **The tie rule.** Here, prizes are split equally among cards, as in the Sisal rules. Families often do things differently: whoever shouts first wins, or the prize is split per person. The second theorem concerns scoring with one full point per winner, including ties: normalized by the total points awarded, ambo is equal. In the simulations, this scoring system also reduces the advantage for the other prizes. The theorem doesn't determine who gets paid under other rules.
- **The scenario.** In sections 1–7, everyone has a complete set. Section 8 distinguishes between a set replacing the board and one playing against it, under different assumptions about where the cards come from. It also assumes the board pays for six cards and fixes how the prize pool is divided. Different assumptions can change both the numbers and the relative importance of the mechanisms described.
- **Statistical power.** The advantage for tombola with 3 participants doesn't emerge at the chosen threshold in my million games; the 4-million-game replication detects it (section 2).
- **Proofs and explanations.** The two theorems are proved. The role of similarity between rows and cards is supported by three tests (controlled shared pairs, the dose, and board variants), each of which also changes other properties of the sets: this is the best-supported explanation, not a theorem. The straight lines and formulas in sections 6, 7, and 8 are empirical approximations, valid over the simulated range.

</details>

<details class="post-section" markdown="1">
<summary markdown="block">

## 10. The code

</summary>

All the code and raw data are on GitHub: [loodsph/tombola-python](https://github.com/loodsph/tombola-python), under the MIT license.

`tombola.py` is a single file of around 300 lines, using standard Python plus `tqdm` for the progress bar and `matplotlib` for the chart. The main functions:

- `crea_cartelle_reali`: builds the board and the players' sets, with the `cartelle_originali` and `cartelle_randomiche` options;
- `simula_partita`: plays one game and returns each participant's share of each prize;
- `corsa`: plays many games with a seed and saves sums, squares, and ties;
- `test_tabellone` and `test_giocatori`: calculate z and compare it with the Bonferroni threshold;
- `potenza` and `partite_necessarie`: the calculations from section 2;
- `grafico_differenze` and `analizza_punti_doppi`: the chart of 15 comparisons and the ties.

To rerun all the main simulations:

```bash
python tombola.py
```

The program plays a million games with 2, 3, 5, and 7 participants, saves the results in `risultati_2.json` … `risultati_7.json`, prints the tests, and draws the chart, with intervals corrected for 15 comparisons as in the figure in section 2. On my Mac, it takes about 50 minutes in total.

For a single run, for example 5 participants with balanced columns:

```python
from tombola import corsa, test_tabellone

res = corsa(1_000_000, 5, seme=3005, cartelle_originali=False)
test_tabellone(res)
```

### The vectorized engine

The `motore_vettoriale/` folder contains the second engine, used for the replications and the experiments in sections 5–9. It uses the generator from `tombola.py` and has one command per experiment, for example:

```bash
cd motore_vettoriale
python esperimenti.py dose
```

The other commands are `confronti`, `corse`, `pareggi`, `varianti`, `controllati`, `partecipanti`, `sciolte`, `coppie`, `generatori`, `tre_per_colonna`, and `diagnostica`, or `tutti` for all of them: one for each experiment in the article. With a million games per configuration, running them all takes about half an hour.

Different seeds and pools give the same values within statistical error, rather than identical digits: the pools used for the article weren't preserved. That's why `risultati_motore_originali/` contains the exact results used here and the scripts that produced them. The `prima_versione/` folder contains my original code, including the `ambi_controllati` option from section 6.

</details>

<script>
(function () {
  function apriSezioneDaLink() {
    var id;
    try { id = decodeURIComponent(window.location.hash.slice(1)); }
    catch (e) { return; }
    var destinazione = document.getElementById(id);
    if (!destinazione) return;
    var sezione = destinazione.closest('details.post-section');
    if (!sezione) return;
    sezione.open = true;
    destinazione.scrollIntoView();
  }
  apriSezioneDaLink();
  window.addEventListener('hashchange', apriSezioneDaLink);

  var frames = Array.prototype.slice.call(document.querySelectorAll('iframe.grafico'));
  var scuro = window.matchMedia('(prefers-color-scheme: dark)');
  function tema() {
    var t = document.documentElement.getAttribute('data-theme');
    return t || (scuro.matches ? 'dark' : 'light');
  }
  function applica(f) {
    try {
      var d = f.contentDocument;
      if (!d || !d.head) return;
      d.documentElement.setAttribute('data-theme', tema());
      var bg = getComputedStyle(document.documentElement).getPropertyValue('--bg-color').trim() || getComputedStyle(document.body).backgroundColor;
      var st = d.getElementById('blog-bg');
      if (!st) { st = d.createElement('style'); st.id = 'blog-bg'; d.head.appendChild(st); }
      st.textContent = ':root{--surface:' + bg + ' !important} html,body{background:' + bg + ' !important} .viz{padding-left:0;padding-right:0}';
    } catch (e) {}
  }
  frames.forEach(function (f) {
    f.addEventListener('load', function () { applica(f); });
    applica(f);
  });
  function tutti() { setTimeout(function () { frames.forEach(applica); }, 0); }
  new MutationObserver(tutti).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (scuro.addEventListener) scuro.addEventListener('change', tutti);
  window.addEventListener('message', function (e) {
    if (!e.data || e.data.tipo !== 'altezza-grafico') return;
    frames.forEach(function (f) { if (f.contentWindow === e.source) f.style.height = e.data.altezza + 'px'; });
  });
})();
</script>
