---
layout: post
title: "Heart meds, trauma, and free will"
seo_title: "Propranolol and memory: heart medication for trauma and PTSD"
date: 2026-05-02
categories: [farmacologia, filosofia]
tags: [propranolol, neuroscience, ptsd, memory, free will]
description: "When heart medications directly interfere with our brain"
seo_description: "Propranolol can slow the heart, and it also reaches the brain. Studies on traumatic memories and PTSD have given mixed results."
pixel_icon: "free_will.png"
smooth_image: true
lang: en
ref: propranolol
redirect_from:
  - /farmacologia/filosofia/2026/05/02/propranolol-en.html
image:
  path: /assets/social/propranolol-en.png
  width: 1200
  height: 630
---

## Philosophical part

> We are a lump of meat and neurons moving through the world.

There is no little man inside the man making decisions; our actions are the result of electrical signals propagating, responding to stimuli caused by other stimuli, and so on back to the Big Bang.

Yet free will is a very strong perception and a fundamental pillar of our entire society, basically to punish violent behaviors.

So let's play this game. I don't know if it exists, but having the perception of it, I behave as if it did, as if I truly had power over my actions.

Let's take an interesting case. [This research roundup](https://www.niskanencenter.org/research-roundup-lead-exposure-causes-crime/) analyzes the effects of lead poisoning on people. It increases aggression and decreases IQ. Crimes literally increase in a contaminated area. Can we say that the behaviors of people exposed to this metal are their "fault"?

This is a very clear example, *imho*, of how external chemistry impacts our behaviors. In the previous case, negatively. **What if it could be used positively?**

## But what do heart meds have to do with it?

A word of caution. This is an area of research. The [VA/DoD guidelines](https://www.ptsd.va.gov/professional/treat/txessentials/clinician_guide_meds.asp) prioritize trauma-focused psychotherapies for post-traumatic stress disorder (PTSD). Evidence is insufficient to recommend for or against beta blockers for PTSD.

I can already hear the criticisms: *"You don't need drugs to solve problems, it's all a matter of willpower"*, *"you are spoiled"*, etc...

Give me the benefit of the doubt:

Drugs have many targets, including [receptors]({% post_url 2026-04-02-cytisine-en %}). **Propranolol** blocks the β₁ and β₂ receptors that respond to adrenaline and noradrenaline. That helps explain why it can slow the heart. Here’s the part I find even more interesting. It also crosses the blood–brain barrier.

What we call an “adrenaline rush” involves several systems. In the brain, [noradrenaline and the amygdala](https://pubmed.ncbi.nlm.nih.gov/29764974/) help shape memories of emotionally intense events. The hippocampus helps us remember their context. Separating facts from feelings is much easier on paper than in an actual [memory]({% post_url 2026-01-18-bugs-bunny-en %}).

Trauma makes sense. It makes us run away when we find ourselves in a previously experienced situation that we know is dangerous. It's an important thing: avoiding moderate trauma at all costs is a problem. Living in a bubble is not a good idea. However, it can happen that the response is disproportionate, and I don't believe that suffering uselessly serves any purpose.

A new memory becomes more stable over time. That’s **consolidation**. Under certain conditions, recalling a memory can make it susceptible to change again. The process of stabilizing it again is called **reconsolidation**. What if dampening noradrenergic signalling at that point changed the emotional response to the memory?

## The three stages of propranolol

**Immediately after trauma.** [Pitman and colleagues](https://pubmed.ncbi.nlm.nih.gov/11822998/) studied this possibility within hours of the event. In a [later randomized trial](https://pubmed.ncbi.nlm.nih.gov/22070357/), propranolol did not significantly reduce PTSD symptoms compared with placebo in the full sample.

**During memory reactivation.** Here the participants already had PTSD. [Brunet and colleagues (2018)](https://pubmed.ncbi.nlm.nih.gov/29325446/) observed greater symptom reduction with propranolol than with placebo when given before reactivation. In [Roullet and colleagues (2021)](https://pubmed.ncbi.nlm.nih.gov/33612830/), both groups improved, with no overall advantage for the drug.

**During exposure therapy.** One hypothesis is that people learn that a cue associated with the trauma can be safe in the present context. This is called *fear extinction*. Timing a session cannot tell us which mechanism is at work or whether the drug will help.

{% raw %}
<style>
.pw {
  --pw-bg: var(--card-bg, #ffffff);
  --pw-ink: var(--text-color, #222222);
  --pw-muted: var(--text-muted, #6b6b6b);
  --pw-line: var(--border-color, #e5e5e5);
  --pw-amigdala: #c0392b;
  --pw-vmpfc: #1f6e62;
  --pw-warn: #c07c0e;
  --pw-hover: var(--bg-color, #fafafa);

  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  background: var(--pw-bg);
  color: var(--pw-ink);
  padding: 1.25rem;
  border: 1px solid var(--pw-line);
  max-width: 700px;
  margin: 2rem auto;
  font-size: 13.5px;
  line-height: 1.55;
  box-sizing: border-box;
  position: relative;
  background-image: radial-gradient(circle at 1px 1px, rgba(0,0,0,0.04) 1px, transparent 0);
  background-size: 8px 8px;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .pw {
    --pw-amigdala: #e05c4a;
    --pw-vmpfc: #3db99f;
    --pw-warn: #e8a030;
    background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0);
  }
}
:root[data-theme="dark"] .pw {
  --pw-amigdala: #e05c4a;
  --pw-vmpfc: #3db99f;
  --pw-warn: #e8a030;
  background-image: radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0);
}
.pw *, .pw *::before, .pw *::after { box-sizing: border-box; }
.pw-content { background: var(--pw-bg); padding: 0.5rem; margin: -0.5rem; position: relative; }
.pw-header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid var(--pw-line); padding-bottom: 0.6rem; margin-bottom: 1rem; gap: 1rem; flex-wrap: wrap; }
.pw-title { font-size: 0.95rem; font-weight: 600; letter-spacing: -0.01em; }
.pw-title::before { content: "// "; color: var(--pw-muted); font-weight: 400; }
.pw-tag { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.18em; color: var(--pw-muted); }
.pw-controls { display: grid; gap: 0.75rem; margin-bottom: 1rem; }
.pw-label { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.18em; color: var(--pw-muted); margin-bottom: 0.4rem; display: block; }
.pw-buttons { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--pw-line); }
.pw-btn { background: var(--pw-bg); border: none; border-right: 1px solid var(--pw-line); padding: 0.6rem 0.4rem; font-family: inherit; font-size: 0.72rem; cursor: pointer; color: var(--pw-ink); transition: background 0.12s ease; line-height: 1.3; }
.pw-btn:last-child { border-right: none; }
.pw-btn:hover { background: var(--pw-hover); }
.pw-btn.active { background: var(--pw-ink); color: var(--pw-bg); }
.pw-toggle { display: flex; align-items: center; gap: 0.7rem; border: 1px solid var(--pw-line); padding: 0.5rem 0.7rem; cursor: pointer; user-select: none; background: var(--pw-bg); }
.pw-toggle:hover { background: var(--pw-hover); }
.pw-toggle-box { width: 14px; height: 14px; border: 1px solid var(--pw-line); background: var(--pw-bg); flex-shrink: 0; position: relative; }
.pw-toggle.on .pw-toggle-box { background: var(--pw-ink); }
.pw-toggle.on .pw-toggle-box::after { content: ""; position: absolute; inset: 3px; background: var(--pw-bg); }
.pw-toggle-label { font-size: 0.8rem; font-weight: 500; }
.pw-toggle-state { margin-left: auto; font-size: 0.65rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--pw-muted); }
.pw-readout { border: 1px solid var(--pw-line); padding: 0.85rem 0.95rem; background: var(--pw-bg); }
.pw-readout-tag { font-size: 0.62rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--pw-muted); margin-bottom: 0.45rem; display: flex; align-items: center; gap: 0.5rem; }
.pw-dot { width: 7px; height: 7px; background: var(--pw-vmpfc); display: inline-block; }
.pw-dot.warn { background: var(--pw-warn); }
.pw-dot.bad { background: var(--pw-amigdala); }
.pw-dot.neutral { background: var(--pw-muted); }
.pw-readout-text { font-size: 0.85rem; line-height: 1.55; }
.pw-readout-text em { font-style: italic; color: var(--pw-amigdala); font-weight: 500; }
.pw-footer { margin-top: 0.85rem; font-size: 0.8rem; color: var(--pw-ink); text-align: left; }
.pw-footer::before { content: "→ "; }
@media (max-width: 480px) {
  .pw { padding: 1rem; font-size: 12.5px; }
  .pw-btn { font-size: 0.68rem; padding: 0.55rem 0.3rem; }
  .pw-title { font-size: 0.85rem; }
  .pw-readout-text { font-size: 0.8rem; }
}
</style>

<div class="pw" id="propranololoWidget">
  <div class="pw-content">
    <div class="pw-header">
      <div class="pw-title">the three stages of propranolol</div>
      <div class="pw-tag">studies and hypotheses</div>
    </div>
    <div class="pw-controls">
      <div>
        <span class="pw-label">context</span>
        <div class="pw-buttons" role="group">
          <button class="pw-btn active" data-time="subito">Right after<br>the trauma</button>
          <button class="pw-btn" data-time="breve">Reactivation</button>
          <button class="pw-btn" data-time="lunga">Exposure</button>
        </div>
      </div>
      <div class="pw-toggle on" id="pwToggle" tabindex="0" role="switch" aria-checked="true">
        <div class="pw-toggle-box"></div>
        <span class="pw-toggle-label">propranolol</span>
        <span class="pw-toggle-state" id="pwToggleState">active</span>
      </div>
    </div>
    <div class="pw-readout" aria-live="polite">
      <div class="pw-readout-tag">
        <span class="pw-dot" id="pwDot"></span>
        <span id="pwOutcome">outcome</span>
      </div>
      <div class="pw-readout-text" id="pwDescription">—</div>
    </div>
    <div class="pw-footer">Propranolol is contraindicated in anyone with a history of asthma or bronchospasm. Avoid abrupt withdrawal. Discuss any treatment changes with your doctor. <a href="https://www.medicines.org.uk/emc/product/100820/smpc">Product information</a></div>
  </div>
</div>

<script>
(function() {
  const widget = document.getElementById('propranololoWidget');
  if (!widget) return;
  const scenari = {
    'subito-on': {"dotClass": "neutral", "outcome": "Prevention", "desc": "Early treatment trials have not shown a reliable clinical benefit in preventing PTSD."},
    'subito-off': {"dotClass": "neutral", "outcome": "Outcomes vary", "desc": "Acute distress does not mean someone will develop PTSD. Control groups help us understand what happens without the drug."},
    'breve-on': {"dotClass": "warn", "outcome": "Mixed results", "desc": "Brunet found a benefit for symptoms. In the Roullet trial, overall improvement was similar with placebo."},
    'breve-off': {"dotClass": "neutral", "outcome": "The control group", "desc": "In the Roullet trial, participants who received a placebo before reactivation also improved."},
    'lunga-on': {"dotClass": "warn", "outcome": "Open question", "desc": "Reactivation studies do not establish whether adding propranolol to exposure therapy helps or hinders treatment."},
    'lunga-off': {"dotClass": "vmpfc", "outcome": "Learning", "desc": "During exposure, a person can learn that a cue once associated with danger is now safe."},
  };
  let state = { time: 'subito', drug: true };
  const buttons = widget.querySelectorAll('.pw-btn');
  const toggle = widget.querySelector('#pwToggle');
  const toggleState = widget.querySelector('#pwToggleState');
  const outcome = widget.querySelector('#pwOutcome');
  const description = widget.querySelector('#pwDescription');
  const dot = widget.querySelector('#pwDot');
  function render() {
    const key = state.time + '-' + (state.drug ? 'on' : 'off');
    const s = scenari[key];
    outcome.textContent = s.outcome;
    description.textContent = s.desc;
    dot.className = 'pw-dot ' + s.dotClass;
    buttons.forEach(b => { b.classList.toggle('active', b.dataset.time === state.time); b.setAttribute('aria-pressed', b.dataset.time === state.time); });
    toggle.classList.toggle('on', state.drug);
    toggle.setAttribute('aria-checked', state.drug);
    toggleState.textContent = state.drug ? 'active' : 'inactive';
  }
  buttons.forEach(btn => { btn.addEventListener('click', () => { state.time = btn.dataset.time; render(); }); });
  function flipDrug() { state.drug = !state.drug; render(); }
  toggle.addEventListener('click', flipDrug);
  toggle.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipDrug(); } });
  render();
})();
</script>
{% endraw %}

If an external intervention, apparently designed for something else entirely, has an effect on such an important part of everyone's personality, can we really say we are steering the ship?

Suppose you wake up from a coma after a bad accident and have forgotten everything. Are you still you? Will you like the same things? Will you love the same people? Something that really happened in the past has effects on the present because its consequences are "visible" to us. If an event no longer has any link to the present, did it really happen to you?

If you went to Japan, loved it, internalized their idea of respect, and it made your life better, more fulfilling, but then you forget everything? Can you say you've ever been there? Sure, there are photos on Instagram, but then what?

Our experiences characterize us, for better or worse. What these interventions try to do is go and rewrite ourselves.

I try to be pragmatic. In allergic reactions, the immune system gets "confused", mistaking something relatively harmless seen in the past for a huge danger and activating a series of responses that end up being the real problem. No one would have any doubts about modulating a hyper-reactive immune system, why should we treat another system differently?
