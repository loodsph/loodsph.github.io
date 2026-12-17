---
layout: post
title: "Back in My Day"
seo_title: "Are younger generations really in moral decline?"
date: 2026-12-13
categories: [psicologia, statistica]
tags: [psychology, bias, statistics, simulations, society]
description: "Morality: store in a cool, dry place away from direct sunlight. Best before: see back of pack."
pixel_icon: "ai-miei-tempi.png"
lang: en
ref: ai-miei-tempi
redirect_from:
  - /psicologia/statistica/2026/12/13/ai-miei-tempi-en.html
image:
  path: /assets/social/ai-miei-tempi-en.png
  width: 1200
  height: 630
---

I've reached that age when twenty-year-olds start to strike me as ~~fucking idiots~~ a bit thick.

This worries me. I distinctly remember being twenty and thinking that people who thought twenty-year-olds were a bit thick were themselves a bit thick.

Which raises an epistemological problem.

Are twenty-year-olds really a bit thick, or am I getting a bit thick myself?

The two hypotheses, incidentally, aren't mutually exclusive.

## An old problem

I asked Astra 6.3, set to high effort, to dig up some quotes from eminent figures of the past lamenting the declining morals of the generations that followed them.

{% include ai-miei-tempi/history.html %}

That business about the flute girls warrants further investigation.

Horace is still my favourite. Here are the last three lines of [Book III, Ode 6](https://www.thelatinlibrary.com/horace/carm3.shtml) (in translation, since no line of Latin will ever grace these pages).

> Our parents, worse than our grandparents, gave birth to us, worse still, and we in turn will bring forth children more corrupt than we are.

At least Horace included himself.

## Could I possibly write a post on this blog without a mathematical model?

Suppose we could put a number on the average morality of a generation. Let's call it $$M$$ and measure it in Horaces (Or, short for *Orazio*, as we call him in Italian).

Let's give Homer's generation an average morality of 100 Or.

Assuming each generation is morally worse than the last by a fraction $$r$$, we can describe the evolution of human morality with the following equation.

$$
M_n=M_0(1-r)^n
$$

At 25 years per generation, roughly 113 generations have come and gone since Homer.

Let's see what happens.

{% include ai-miei-tempi/figure.html chart="horace" title="Horace’s model" kind="Satirical simulation" %}

With a very modest 5% drop in morality per generation, we'd have lost 99.7% of our original morality.

We can even calculate the **half-life of human morality**. Assuming a positive rate of decay and sticking with 25 years per generation, we get

$$
t_{1/2}=25\frac{\ln(0.5)}{\ln(1-r)}
$$

With $$r = 5\%$$, that works out to about **338 years**.

By rights, we should have been back on all fours centuries ago.

Obviously, I'm just playing around with this model.

I made up a quantity, assigned it a value and decided it would vary according to a law I also made up.

I was curious, though, to see whether anyone had tackled the problem with a little more methodological rigour than I had.

Apparently so.

## The illusion of moral decline

In 2023 Adam Mastroianni and Daniel Gilbert published a paper in *Nature* called [The illusion of moral decline](https://doi.org/10.1038/s41586-023-06137-x).

The authors collected and analysed data from roughly **12.5 million people** in at least 60 countries to try to answer a few questions.

- How widespread is the belief that society is in moral decline?
- How long have we believed it?
- Are we right?
- And if we aren't, why are we convinced that something is happening when it isn't?

### Before we go any further

For much of the paper, the authors took morality to mean a handful of qualities just about everyone values, such as honesty, kindness and a willingness to help others.

This spares us the trouble of deciding whether wearing a pair of trousers with the crotch down by your knees constitutes a violation of some universal moral principle.

### How long have we been going to the dogs?

The authors dug up 177 survey questions put to 220,772 Americans between 1949 and 2019.

One of them went something like this.

> Over the past few decades, do you think our society has become more or less honest?

For 84.18% of the questions, a majority of respondents thought things had got worse.

They then extended the analysis to 59 other countries and found answers to 58 questions from a further 354,120 people.

Same result for 86.21% of the questions.

Humanity seems to be in fairly broad agreement about the direction humanity is heading in.

### Whose fault is it?

Suppose the Italian population was, on average, more honest in 2005 than it was in 2020.

How could this have happened?

There are two possibilities. Both could quite happily be true.

1. The people who were around in both years became more dishonest over those fifteen years.
2. The people who left the population were, on average, more honest than the people who replaced them.

The authors tried to establish which of the two mechanisms people held responsible for moral decline.

Both.

Apparently we're convinced that young people are worse than we are and that we're worse than we were when we were young.

### But are we really hurtling towards the depths of moral depravity?

This is where the authors had an idea as simple as it was elegant.

Suppose that in 1980 we ask a representative sample of the population how honest the people around them are.

We ask the exact same question in 1990, 2000, 2010 and 2020.

If society's morals really were declining as steadily as we think, we'd expect the scores to fall over time, assuming our standards stayed the same.

The interesting thing is that we already have the data.

For decades, surveys have been asking people things like this.

- Were you treated with respect yesterday?
- Do you think people generally try to help others or mostly look out for themselves?
- In the past twelve months, how often have you helped a stranger carry their shopping or a suitcase?

The authors found 107 such questions in the US, put to a total of **4,483,136 people between 1965 and 2020**. Each question had been asked at least twice, at least ten years apart.

They ran a regression for each question, using the year of the survey as the independent variable.

The authors report that, on average, the survey year explained **less than 0.3% of the variation** in individual responses in the US.

They repeated the analysis on **33 samples outside the US**, covering another **7,432,736 people**. Less than **0.2%**.

R² tells us what proportion of the variation in responses the model explains.

Now, even in the same year, people give wildly different answers. An R² of 0.003 for individual responses doesn't mean the average stayed put. If the interviews were evenly spread over time, for instance, I could get an R² like that even if the average fell steadily by a fifth of a standard deviation over the whole period.

What's interesting is that when we look back, we describe a **steep, steady decline**. Yet there's no sign of it in the answers we gave year after year when asked about the present.

{% include ai-miei-tempi/figure.html chart="gss" title="Do people try to help others?" kind="Survey data · Study 4" %}

It's as if, in 1990, everyone was convinced people had been better in 1980.

In 2000 everyone was convinced people had been better in 1990.

In 2010 everyone was convinced people had been better in 2000.

And yet, when we asked what the people around them were like, we got more or less the same answer for forty years.

Obviously, we're still measuring perceptions of morality. We don't have a properly calibrated moralometer we can go around taking readings with.

It's also possible that over the decades the standards by which we judge certain behaviours have changed.

Either way, we have a discrepancy to explain.

## How to build an illusion

The authors propose a mechanism that requires two ingredients.

### Biased exposure

Suppose that today, in my home town, ten thousand people have had perfectly civil interactions with one another.

A hundred have helped an elderly person carry their shopping.

One has kicked a dog.

Which of those stories am I most likely to hear?

I doubt I'll see this headline on *VareseNews* tomorrow.

> Thousands of Varese residents behave perfectly reasonably for yet another day

Negative information is more likely to grab our attention and get passed on.

So we get a biased sample of information about the behaviour of our contemporaries.

So far, though, all we've explained is why we might have a very low opinion of the people around us.

We still need to explain why we'd have a better opinion of the people who were around us twenty years ago.

We had newspapers twenty years ago too.

### Biased memory

There's a psychological phenomenon called the [*fading affect bias*](https://doi.org/10.1002/%28SICI%291099-0720%28199710%2911%3A5%3C399%3A%3AAID-ACP462%3E3.0.CO%3B2-E).

Generally speaking, the emotion attached to negative memories tends to fade faster than the emotion attached to positive ones.

I can remember perfectly well that I had a rotten day fifteen years ago without being able to relive quite how annoyed I was at the time.

This introduces an interesting asymmetry.

When I judge the present, I have a steady stream of information in which bad news is overrepresented.

When I judge the past, I have to piece that information back together. By then the bad news has lost some of its sting.

Together, the two phenomena could produce the perception of steady moral decline even in a society where average morality stays perfectly constant.

## Let's simulate it

Let's put together a population of extremely boring human beings who, for the next fifty years, will behave in exactly the same way.

Year in, year out, the number of positive interactions will stay the same. So will the number of negative ones.

For simplicity, let's say 90% of interactions are positive and the remaining 10% negative.

Enter an observer who receives information about these behaviours.

Let's define a parameter $$b$$ that tells us how much more likely news of a negative event is to reach our observer than news of a positive one.

If $$b=1$$, sampling is unbiased.

If $$b=10$$, a negative event is ten times as likely to get through.

Let $$P$$ be the proportion of positive interactions in the population. Among the interactions our observer hears about, the proportion that are positive is

$$
P_{obs}=\frac{P}{P+b(1-P)}
$$

If 90% of all interactions are positive but news of a negative one is ten times as likely to get through, only about 47% of the news reaching our observer will be good.

We've just managed to turn a 90% majority into a minority.

Now let's give our observer a memory.

We'll let the emotional weight of positive and negative memories fade at different rates.

$$
W_+(t)=e^{-\lambda_+t}
$$

$$
W_-(t)=e^{-\lambda_-t}
$$

Here $$t$$ is the number of years since the event. Today, then, $$t=0$$. If $$T$$ is the half-life of the emotional weight of a memory, the corresponding decay rate is $$\lambda=\ln(2)/T$$.

If the emotional impact of negative memories fades faster than that of positive ones, we get

$$
\lambda_->\lambda_+
$$

We can now put together an extremely crude index of the perceived morality of a given period in history.

$$
M(t)=
\frac{P e^{-\lambda_+ t}}
{P e^{-\lambda_+ t}+b(1-P)e^{-\lambda_- t}}
$$

Let's see what happens.

{% include ai-miei-tempi/figure.html chart="memory" title="Build your own moral decline" kind="Illustrative simulation" %}

The funny thing is that we've managed to produce an apparent moral decline without a single person changing their behaviour.

All we changed was how the observer acquires and retains information.

This model, too, is a fairly brutal simplification.

I've assumed that any human behaviour can be classified as positive or negative, that all behaviours carry the same initial weight and that the emotional component of a memory decays according to first-order kinetics.

The parameters are arbitrary and the model makes no claim to quantify the real phenomenon.

I wanted to see whether a fairly simple mechanism could reproduce the effect the researchers observed.

## Let's make some predictions

One of the things I particularly liked about this paper is that the authors went to the trouble of deriving testable predictions from the mechanism they proposed.

### Prediction no. 1: “Everything’s going wrong, but *elsewhere*”

The information I get about people I know personally should be less susceptible to the sampling bias I described earlier.

I also get to see my friends do perfectly ordinary things. The sort of thing that would never make the papers.

So I should perceive less moral decline among people I know.

The authors asked participants to assess changes in morality between 2005 and 2020, distinguishing between the general population and people in their own social circles.

Here's what they found.

- People in general had got worse.
- People the participants knew personally and spent time with in both years had actually got better.
- Participants judged the younger generation less harshly when they were thinking about young people they knew personally.

In short, the world is full of dodgy characters, but we've all been remarkably lucky in our choice of company.

### Prediction no. 2: “That deep longing for a past we only know second-hand”

I love this one.

If one of the mechanisms responsible for the illusion is a distortion of our memories, what happens if we ask someone to assess the moral decline that took place during a period they can't possibly remember?

For instance, **before they were born**.

The authors analysed responses from 387 people. They were asked to rate the morality of the population on a scale of 1 to 7 at five points in time.

- Forty years before they were born.
- Twenty years before they were born.
- The year they were born.
- The year they turned twenty.
- The year of the survey (2021).

The 38 participants under 25 were spared the question about the year they turned twenty. I counted 349 responses to that question in `study5b.csv`, which you can find in the [authors’ data archive (ZIP)](https://osf.io/download/tv5jr/).

Here's the result.

{% include ai-miei-tempi/figure.html chart="birth" title="How decent were people?" kind="Survey data · Study 5b" %}

There was no evidence of any perceived moral decline in the forty years before the respondents were born.

The average rating went from 5.14 for the period twenty years before birth to 5.13 for the year of birth (*p* = 0.87).

The decline showed up after they were born.

I had to take a few seconds to appreciate that result.

## A clarification

At this point someone might quite reasonably point out that there are studies documenting a decline in certain cognitive abilities in more recent generations.

There's a phenomenon called the *reverse Flynn effect*, for instance. It's a reversal of the upward trend in intelligence test scores observed over much of the twentieth century. It's been [documented in Norway](https://doi.org/10.1073/pnas.1718793115), among other places.

There's also some [rather interesting work](https://doi.org/10.1001/jama.2025.16613) on the relationship between social media use and cognitive development in adolescents.

I'd like to look at those subjects separately.

I've deliberately limited this post to the perception of declining morals and manners.

If we want to know whether fifteen-year-olds today understand what they read better or worse than fifteen-year-olds did in 1980, we stand a reasonable chance of finding comparable data.

Establishing whether listening to Sfera Ebbasta is morally more reprehensible than listening to Led Zeppelin presents a few additional methodological difficulties (though I do have a *very* strong opinion on the subject, as I think I made clear in the opening paragraph).

## The frame of reference

Suppose I was born in 1950.

At twenty, I wear my hair long, listen to Led Zeppelin, have sex before marriage and have a somewhat fraught relationship with authority.

My father, born in 1920, thinks my generation has lost all sense of morality.

Fifty years go by.

I still listen to Led Zeppelin. I have considerably less hair. And I think kids who listen to trap, get their faces tattooed and post dance videos on TikTok have lost all sense of morality.

In the meantime, premarital sex has ceased to be a particularly pressing issue.

What happened?

It's possible I had the extraordinary good fortune to be born at precisely the point in history when humanity struck the perfect balance between individual freedom and public decency.

It's also possible I took the customs I grew up with and arbitrarily made them the yardstick by which I judge everyone else.

I'm leaning towards the latter.

In [That day at Disneyland]({% post_url 2026-01-18-bugs-bunny-en %}) I wrote about our curious tendency to feel nostalgic for times we've only ever lived through other people's memories.

I did, however, overlook a question that, as I get older, is starting to feel rather personal.

**Does the fact that I was there make me a reliable witness?**

In 2019 John Protzko and Jonathan Schooler published a paper in *Science Advances* called [Kids these days: Why the youth of today seem lacking](https://doi.org/10.1126/sciadv.aav5916).

People who placed more value on authority were more inclined to complain that kids these days had less respect for their elders. Those who did better on a vocabulary test were more inclined to think kids were getting less intelligent. And the more authors people recognised on a list of names, the more convinced they were that children today enjoyed reading less.

Fair enough. If I read a lot, I can see how I might be quick to notice that you never open a book.

Here's where it gets interesting.

They gave 1,500 people the author recognition test. They told some they'd scored in the top 15% of the population. Others were told they'd scored in the bottom 15%.

One small detail. The researchers decided at random who got which result.

On average, those who'd been told they'd done badly remembered enjoying reading a little less **as children**. That small difference in what they remembered was, in turn, linked to a slightly kinder assessment of kids today.

The indirect effect through memories of childhood was small (β = −0.009). The direct effect of the feedback on how adults judged kids today was not statistically significant.

Apparently, when I try to remember how much I liked reading as a kid, I take my cue from what I think of myself today.

There's one thing I'm still curious about, though. At what point did “I listened to Led Zeppelin when I was twenty” turn into “Back in my day we all listened to good music”?

## Conclusions

The fact that people have been complaining about the next generation for three thousand years doesn't mean they've been wrong for three thousand years running.

If every morning on my way out of the house I announced that it was about to rain, after a few years you'd have excellent grounds for doubting my abilities as a meteorologist.

You'd have somewhat less reason to leave your umbrella at home in the middle of a thunderstorm.

It's perfectly possible that certain behaviours have become more frequent, that certain social conventions have disappeared and that some of these changes have undesirable consequences.

What I do find statistically rather curious is that, over the course of a few thousand years of human civilisation, so many people have had the extraordinary good fortune to witness the exact moment our morals started going downhill.

**And that this moment in history coincides, with some regularity, with their own birth.**

---

## References

- Mastroianni, A. M. & Gilbert, D. T. (2023). [The illusion of moral decline](https://doi.org/10.1038/s41586-023-06137-x). Nature, 618, 782–789.
- Protzko, J. & Schooler, J. W. (2019). [Kids these days: Why the youth of today seem lacking](https://doi.org/10.1126/sciadv.aav5916). Science Advances, 5(10), eaav5916.
- Walker, W. R., Vogl, R. J. & Thompson, C. P. (1997). [Autobiographical memory: Unpleasantness fades faster than pleasantness over time](https://doi.org/10.1002/%28SICI%291099-0720%28199710%2911%3A5%3C399%3A%3AAID-ACP462%3E3.0.CO%3B2-E). Applied Cognitive Psychology, 11(5), 399–413.
- Bratsberg, B. & Rogeberg, O. (2018). [Flynn effect and its reversal are both environmentally caused](https://doi.org/10.1073/pnas.1718793115). PNAS, 115(26), 6674–6678.
- Nagata, J. M. et al. (2025). [Social Media Use Trajectories and Cognitive Performance in Adolescents](https://doi.org/10.1001/jama.2025.16613). JAMA, 334(21), 1948–1950.
