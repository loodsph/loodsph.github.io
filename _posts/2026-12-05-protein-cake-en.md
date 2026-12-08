---
layout: post
title: "Debugging of a Protein Cake"
seo_title: "Protein cake: egg whites, whey and the science of a soft crumb"
date: 2026-12-05
categories: [cucina, scienza]
tags: [protein-cake, egg-whites, whey, chemistry, nutrition]
description: "Nutritional optimization, protein foams and calories well spent. Experiments, a recipe and an interactive calculator."
pixel_icon: "protein-cake-pixel.png"
smooth_image: true
lang: en
ref: protein-cake
---

*Nutritional optimization, protein foams and calories well spent.*

A protein cake seems like a simple recipe until you try to really optimize it.

The initial goal was fairly specific: maximize protein, minimize calories and produce something I would actually want to eat.

The problem is that these three goals do not necessarily align.

Egg whites and protein powder make nutritional optimization relatively straightforward. From a food science perspective, however, things get more complicated.

Too much water and the inside stays wet. Too much energy during mixing and the foam collapses. Too much heat and the result resembles a rubber sponge.

So I started treating the recipe as a formulation problem, changing ingredients and process parameters and observing how the system behaved.

## The current stable build

| Ingredient | Quantity |
|---|---:|
| Pasteurized egg whites | 200 g |
| Bulk chocolate whey | 40 g |
| Cornstarch | 10 g |
| Erythritol | 5 g |
| Maltitol | 10 g |
| Perugina dark chocolate chips | 15 g |
| Lemon juice | 1 tablespoon |

No flour, no oil, no butter and, above all, no baking powder.

The main raising agent is simply air.

Its closest relative is **angel food cake**: egg whites whipped with sugar, acidification and a small starch component, without chemical leavening. Starch gelatinization, together with the proteins, helps set the expanded structure. This is a useful reference in [research on angel food cake rheology](https://www.sciencedirect.com/science/article/pii/S0023643809003132). Here, however, whey and polyols replace much of the traditional ingredients, and the chips introduce fat: the principle is similar, but the formulation differs.

## Egg white as a structural material

Egg white consists of approximately 90% water. Most of the remainder is protein.

I use pasteurized egg whites: heat treatment can alter their foaming properties and make whipping more difficult than with fresh egg whites. The effect depends on the treatment and product, and may require different whipping times, as [experiments with pasteurized egg whites](https://onlinelibrary.wiley.com/doi/full/10.1002/fsn3.911) show. When switching brands, I would therefore not assume that the same settings will produce the same volume.

During whipping, mechanical agitation partially unfolds the proteins, which arrange themselves at the air–water interface, forming a film around the bubbles.

The result is a colloidal system: a foam.

Several phenomena occur simultaneously during baking:

- thermal expansion of air;
- production of water vapor;
- protein denaturation and aggregation;
- progressive setting of the structure.

The challenge is not simply to incorporate air.

It is to incorporate it, preserve it during preparation and turn that temporary structure into something stable after baking.

## A question of pH

Before whipping the egg whites, I add a tablespoon of lemon juice.

Egg white naturally has an alkaline pH. Adding citric acid through lemon juice changes the pH and, consequently, the electrostatic interactions between proteins.

Acidification can bring some proteins closer to their isoelectric point, changing their interactions at the air–water interface. It can also slow the formation of some disulfide bonds involved in protein aggregation, reducing the risk of overwhipping the egg whites.

The exact behavior depends on the final pH, the protein composition and the processing conditions.

The desired result is a stable, elastic foam, resilient enough to survive the incorporation of the dry ingredients.

This is the same principle behind using cream of tartar when making meringues.

Lemon juice, then, is not a raising agent.

It modifies the properties of the foam.

In this series of trials, however, I have not compared batches with and without lemon juice. Its usefulness in my formulation remains a choice supported by theory, rather than an experimentally isolated effect.

## Stiff peaks: a mistake that improved the recipe

Initially, I whipped the egg whites into a relatively soft foam.

During one experiment, I accidentally whipped them to much stiffer peaks.

The result was interesting: the cake expanded considerably more in the oven than in previous attempts.

This introduced a new problem, though.

A taller, more aerated structure can slow heat transfer to the center. The incorporated air reduces the system's apparent thermal conductivity, while the greater thickness increases the distance the heat must travel.

A better foam does not necessarily mean faster baking.

Quite the opposite.

Stiff peaks have nevertheless become my preferred configuration. The result is softer and the structure, when properly set, is considerably better.

The goal is to achieve stiff peaks without ending up with a dry, grainy or overwhipped foam.

## The starch-free experiment

Ten grams of cornstarch contribute approximately 35 kcal.

That is not much, but in a recipe designed to maximize protein density, it seemed reasonable to ask whether they were really necessary.

After all, with 200 g of egg whites and 40 g of whey, the system already contains a substantial amount of protein capable of forming a structure during heating.

So I removed the starch entirely.

### Test A — 0 g of starch

- Egg whites whipped to stiff peaks.
- Initial baking stage: 30 minutes in a conventional oven at 150 °C.
- Core temperature after this stage: approximately 80 °C.

The expansion in the oven was remarkable.

Initially, the structure even looked better than the version containing starch.

The problem was the inside: extremely moist, almost wet.

My first hypothesis was insufficient baking. I tried continuing the bake at a higher oven temperature, but the core stayed around 80 °C: the outside dried out and burned while the inside remained wet. **The 80 °C reading was therefore not a chosen stopping point: I could not reach Test B's 89 °C in the oven without damaging the outside.**

Only after that attempt did I switch to the microwave, bringing the core temperature to approximately 90 °C. Changing the heating method, however, does not provide a controlled test of the insufficient-baking hypothesis.

The result:

**structural collapse and an interior that was still mushy.**

The microwave introduces a confounding variable because its heating mechanism differs from that of the oven. I therefore cannot attribute the collapse exclusively to the absence of starch.

One hypothesis is that volumetric heating, which is not necessarily uniform, generated steam too rapidly for a still-weak matrix, rupturing the bubble walls. Increasing vapor pressure is also discussed for [microwave-baked cakes](https://www.sciencedirect.com/science/article/pii/S0023643810000083), but the mechanism of collapse was not measured here.

One observation remains interesting, though: even at a high internal temperature, I did not obtain a satisfactory crumb.

### Test B — 10 g of starch

I repeated the experiment, keeping the stiff peaks and reintroducing 10 g of starch.

- Conventional oven at 150 °C.
- Baking time: 30 minutes.
- Core temperature: approximately 89 °C.

The cake expanded less than the starch-free version.

The inside was still slightly moist, but much less so than in the previous test.

Most importantly, once out of the oven, the crumb did not collapse.

The cake still deflated as it cooled: that is normal. Losing some of the volume reached in the oven does not mean losing the internal structure. Even several hours later, the crumb remained stable and soft.

| Parameter | Without starch | With 10 g of starch |
|---|---|---|
| Expansion in the oven | Very high | Lower |
| Core temperature after 30 min | ~80 °C | ~89 °C |
| Internal moisture | Very high | Moderate |
| Texture | Mushy | Soft |
| Final stability | Insufficient after microwaving | Stable crumb even when cool, with normal loss of volume |

**The main limitation is that Test A stayed at approximately 80 °C in the oven, whereas Test B reached approximately 89 °C.** Trying to raise the first cake's temperature damaged the outside without reaching the same core temperature. This difficulty is part of the observed result, but it leaves the two cakes with different thermal histories and limits the comparison of starch's effect.

Ovalbumin accounts for roughly half of egg-white protein. Its denaturation is often placed around 80–84 °C, but this is not an on/off switch: pH, composition and heating rate shift the transition, and holding time matters. At 80 °C, denaturation may already be underway; a single probe reading cannot establish how fully the network has set. Studies of [ovalbumin's thermal properties](https://www.mdpi.com/2310-2861/11/6/470) and [denaturation kinetics](https://pmc.ncbi.nlm.nih.gov/articles/PMC2366979/) illustrate this.

The network in Test A may therefore have been less fully set: some of the difference from Test B could reflect the additional 9 °C, rather than starch alone. The subsequent microwave treatment does not resolve that limitation.

A more informative comparison would bake both versions in the same oven and mold, with the same whipping procedure, **to the same core temperature measured with a probe**, recording time and weight loss. Matching the final temperature does not make the thermal histories identical, but reduces one important difference.

For now, these results support the practical choice to keep the starch, without establishing how much of the improvement it caused.

## What does starch actually do?

My current interpretation is that, in this particular recipe, starch mainly contributes to **the quality of the internal texture**, while the primary structure depends mostly on the protein network.

During heating in the presence of water, starch granules swell and gelatinize.

This changes the viscosity of the aqueous phase and reduces the mobility of water within the matrix.

Starch does not eliminate water.

It changes its distribution and behavior.

A protein matrix containing a lot of water can have a moist, elastic or rubbery texture even when the proteins have coagulated sufficiently.

Starch helps produce a microstructure closer to that of a conventional cake crumb.

My working hypothesis is therefore:

- Egg whites: aeration and primary structure.
- Whey: nutritional contribution and protein network formation.
- Starch: water management, crumb texture and stabilization of the final structure.

Starch stays in the formulation.

Thirty-five calories are a reasonable price to pay for a considerably better texture.

## The sweetening system

The formulation uses two polyols:

**5 g of erythritol + 10 g of maltitol.**

Erythritol has a negligible energy contribution, is less sweet than sucrose and has a characteristic cooling effect due to its endothermic dissolution.

Maltitol has a sensory profile closer to sugar, but contributes approximately 2.4 kcal/g.

The combination offers a good compromise between sweetness, taste and calories.

The total energy cost of the sweetening system is approximately 24 kcal.

## The chocolate-free experiment

Another apparently ideal candidate for removal was the chocolate chips.

Fifteen grams contribute approximately 78 kcal.

From a purely nutritional perspective, they are one of the least efficient ingredients in the recipe.

So I tried removing them.

The result was surprisingly disappointing: the cake lost much of its appeal.

Even though the whey was already flavored, the taste became much less interesting.

The chips do more than add flavor. They introduce localized fat, contrasting textures and small pockets of intense sensory stimulation.

They offer something that a simple food flavoring can hardly replace entirely.

I also discovered that scattering them over the surface works better than folding them into the batter.

This has two advantages:

1. it avoids disturbing the foam during preparation;
2. it makes the same amount of chocolate more noticeable.

The chips stay.

Once again, the caloric cost is justified by the result.

## Method

### 1. Whip the egg whites

Preheat a conventional oven to 150 °C.

Fit the butterfly whisk in the Thermomix, then add 200 g of egg whites and a tablespoon of lemon juice.

Whip at speed 3.5.

Once foam begins to form, gradually add the erythritol and maltitol.

Continue until stiff peaks form, while the foam is still glossy and not grainy.

### 2. Prepare the dry ingredients

Separately mix 40 g of whey and 10 g of cornstarch.

### 3. Fold in the dry ingredients

Gradually add the powders to the whipped egg whites, using a spatula and gentle folding movements from the bottom upward.

In one of my first experiments, I used the Thermomix at speed 6 for about 30 seconds.

I obtained a perfectly homogeneous batter.

And destroyed practically all the foam.

The goal is not maximum homogeneity, but the best homogeneity compatible with preserving the aerated structure.

### 4. Add the chocolate

Transfer the mixture to the baking mold and scatter 15 g of chocolate chips exclusively over the surface.

### 5. Bake

The current configuration is:

**Preheated conventional oven — 150 °C — approximately 30 minutes.**

With softer peaks, approximately 20 minutes were sufficient. The new, more voluminous structure required a longer bake.

In the latest test, the core temperature after 30 minutes was approximately 89 °C. This is an observation, not yet a validated endpoint for this recipe.

The remaining moisture in Test B could also reflect a need for longer baking. Core temperatures around 93–99 °C are commonly cited for cakes, but the endpoint depends on the formula and should be considered alongside the crumb, as [King Arthur Baking explains](https://www.kingarthurbaking.com/blog/2019/07/01/how-to-tell-when-cake-is-done). I therefore cannot conclude that 89 °C automatically means “undercooked,” or transfer a universal threshold to this protein-rich batter.

**Next trial, not yet performed:** a conventional oven at 140 °C for longer, using approximately 94 °C at the core as an experimental target. The idea is to extend internal cooking at a lower oven temperature, checking whether surface browning decreases and the crumb improves after cooling. I will also check for increased rubberiness or dryness.

Baking time still needs to be adjusted to the volume of the batter, the dimensions of the mold and the characteristics of the oven. The probe will help make the next trials comparable, alongside assessment of the final texture.

### 6. Let it settle

**Once out of the oven, the cake deflates: that is completely normal.** During baking, the incorporated air expands and steam helps support the volume. As it cools, the gases contract and some of the steam condenses: the cake loses a little height and settles.

Its maximum volume in the oven is therefore not its final volume. What matters is the crumb after cooling: it should remain soft and cohesive. This normal settling is different from the collapse with a wet, mushy interior observed in the starch-free test.

## Debugging the oven

I experimented with several cooking methods.

The microwave is certainly time-efficient, but did not produce a satisfactory structure. The cake rose less and the bottom remained excessively moist.

Adding a final grill stage did not solve the problem either.

The air fryer proved too aggressive on the surface.

The conventional oven remains the best solution.

I do not consider switching to a fan oven particularly promising, partly because the surface already tends to brown more than I would like.

Erythritol and maltitol are not reducing sugars and do not supply the carbonyl group required to initiate the Maillard reaction. Polyols' limited role in browning is also documented in [trials with maltitol](https://www.mdpi.com/2304-8158/10/11/2545).

Any lactose present in the whey, particularly in concentrates, is a reducing sugar and can react with protein amino groups, including those of lysine: this combination has been studied in [whey–lactose systems](https://www.mdpi.com/2304-8158/11/7/897). Proteins alone are not sufficient to explain a Maillard reaction.

The composition of the chips also matters, but not all their sugars are automatically reducing: sucrose, for example, is not, whereas its hydrolysis products can be. This mechanism has been studied in [cakes containing sugar and lemon juice](https://www.ijpab.com/form/2019%20Volume%207,%20issue%204/IJPAB-2019-7-4-255-260.pdf). Cocoa's color and other thermal processes further complicate the observation. Using polyols, then, does not make the batter sugar-free or identify the cause of browning on its own.

Further increasing heat transfer to the surface could therefore worsen the problem.

One of the next trials will be a short drying stage in the switched-off oven, with the door slightly open, after normal conventional baking.

## Iteration log

| Test | Result | Status |
|---|---|---|
| Mechanical mixing after whipping | Foam destroyed | Rejected |
| Microwave at 600 W | Moist bottom and reduced volume | Rejected |
| Microwave + grill | Insufficient surface improvement | Rejected |
| Air fryer | Excessively aggressive surface cooking | Rejected |
| Conventional oven, 150 °C | Best overall balance | Accepted |
| Chips in the batter | Less noticeable chocolate | Replaced |
| Chips on the surface | Better sensory result | Accepted |
| Acidification with lemon juice | Expected stabilization; no lemon-free control yet | Accepted (theory) |
| Stiff peaks | Better volume and softness | Accepted |
| Removing starch | Wet, mushy interior; different final temperature | Rejected |
| Stiff peaks + 10 g of starch | Soft, stable structure | Accepted |
| Removing the chips | Markedly worse taste | Rejected |
| With/without starch at the same core temperature | To be evaluated | Pending |
| Oven at 140 °C until approximately 94 °C at the core | Hypothesis to test | Pending |
| With/without lemon juice | To be evaluated | Pending |
| Final drying in the switched-off oven | To be evaluated | Pending |
| Concentrated food flavorings | To be evaluated | Pending |

## The nutritional stack

Using the reference nutritional values of the ingredients, the approximate profile of the whole cake is as follows:

| Parameter | Value |
|---|---:|
| Energy | 384 kcal |
| Protein | 48.7 g |
| Non-polyol carbohydrates | 27.5 g |
| Polyols | 15 g |
| Fat | 6.4 g |
| Protein per 100 kcal | 12.7 g |
| Protein per 100 g of ingredients | 16.5 g |

The values per 100 g refer to the combined ingredients before baking. The actual protein density of the baked product will be higher because of water loss.

To calculate it correctly, simply weigh the cake after baking.

## Protein Cake Lab

To explore possible changes to the formulation, I built a small interactive calculator.

The tool lets you change ingredient quantities, customize nutritional values based on the labels and immediately see the effects on calories, macronutrients and protein density.

Polyols are shown separately from other carbohydrates.

You can also enter the actual weight of the cake after baking.

{% include protein-cake-lab.html %}

[Open the interactive calculator]({{ '/calcolatore-tortino-en.html' | relative_url }})

## The cost of optimization

One of the most interesting findings from these experiments is that the least nutritionally efficient ingredients are not necessarily the ones to remove.

| Ingredient | Energy cost | Function |
|---|---:|---|
| Cornstarch | 35 kcal | Texture and water management |
| Chocolate chips | 78 kcal | Taste and sensory contrast |
| Maltitol | 24 kcal | Sweetness |

Removing these three ingredients would save approximately 137 kcal.

I would obtain a product with a much higher protein density.

And probably one that was much less enjoyable to eat.

The point is that nutritional optimization cannot be separated from technological and sensory optimization.

Not all calories that do not come from protein are wasted calories.

Some are necessary overhead.

## What's next?

The structure is now reasonably satisfactory. Some aspects remain to be explored:

- comparing batches with and without starch at the same core temperature;
- testing an oven temperature of 140 °C until approximately 94 °C at the core, assessing browning and texture after cooling;
- comparing batches with and without lemon juice to isolate the contribution of acidification;
- reducing internal moisture through a final drying stage;
- possibly reducing the egg whites from 200 to 180 g;
- varying the whey-to-egg-white ratio;
- using concentrated food flavorings;
- identifying the minimum amount of chocolate that is effective from a sensory perspective.

I have no particular interest in removing starch from the regular recipe again; repeating the comparison under more comparable conditions would help clarify its contribution.

The next stage will mainly involve fine-tuning the process and flavor profile.

## Conclusion

This recipe has become a small multivariable optimization problem.

Volume, moisture, stability, protein density, calories, sweetness and taste all interact.

Optimizing one variable in isolation can make all the others worse.

Starch and chocolate are probably the best examples: both seemed easy to sacrifice, and both turned out to be important to the quality of the product.

The best recipe is not the one with the mathematically highest protein-to-calorie ratio.

It is the one that gets close enough to that limit without reminding you, with every bite, that you are trying to optimize something.

---

### Scientific and technical references

- [Ingredient functionality in batter type cake making](https://www.sciencedirect.com/science/article/pii/S0924224413000083)
- [Scientific gastronomy: on the mechanism of meringue stabilization](https://www.sciencedirect.com/science/article/pii/S0308814623017399)
- [The role of ingredients on thermal and rheological properties of cake batters and the impact on microcake texture](https://www.sciencedirect.com/science/article/pii/S0023643815003096)
- [Rheological properties of angel food cake made with pH unfolded and refolded egg albumen](https://www.sciencedirect.com/science/article/pii/S0023643809003132)
- [Effect of whey protein isolate addition on physical, structural and sensory properties of sponge cake](https://www.sciencedirect.com/science/article/pii/S0268005X16302697)
