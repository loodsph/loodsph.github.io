---
layout: post
title: "The fourth narcissistic wound"
seo_title: "Neural networks and thought: the fourth narcissistic wound explained"
date: 2026-03-08
categories: [filosofia, tecnologia]
tags: [AI, reti neurali, filosofia, complessità]
description: "From Copernicus to AI"
seo_description: "What does a neural network do when it learns? Multiplications, additions and a rule to adjust itself. In the simulation it learns to hit a target."
pixel_icon: "neural_network.png"
smooth_image: true
lang: en
ref: fourth-wound
redirect_from:
  - /filosofia/coding/2026/03/08/la-quarta-ferita-en.html
image:
  path: /assets/social/la-quarta-ferita-en.png
  width: 1200
  height: 630
---

First came Copernicus, at least in [Freud’s 1917 account](https://www.freudedition.net/werke/eine-schwierigkeit-der-psychoanalyse/druckschrift). Earth had lost its place at the centre of the universe. Then came Darwin, explaining to us that we are not special creatures made in the image and likeness of a superior being — we simply randomly took a different evolutionary branch. Then it was Freud's turn to explain that we have a very cumbersome unconscious and that we are not masters of our own house.

Now it's AI's turn to explain that the ability to think has nothing mystical, special, or unfathomable about it. The idea that advanced cognitive abilities can only be achieved through an impenetrable and incredibly complex structure now appears dated. In [one version of the Turing test](https://arxiv.org/abs/2503.23674), after five minutes of conversation, judges picked GPT-4.5 as the human 73% of the time when the model was prompted to adopt a persona. The result depends on the protocol. What it means to think is still an open question.

Three narcissistic wounds — cosmological, biological, psychological — and now a fourth: **the cognitive one**.

---
<br>
But if I say "a neural network learns", what is really happening? To answer we should first define what it means to learn or to think. A task definitely beyond my reach.
But I'd at least like to understand what lies at the basic, practical level of an AI.
From what I understand, it's nothing more than multiplications, additions, and a rule to adjust itself. This simplicity is incredibly fascinating in light of everything we've seen before and the results produced.

## Simulation

A neural network learning to shoot a projectile towards a target.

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
            <div id="nnStatusText" class="nn-status-indicator">Learning...</div>
            <canvas id="nnSimCanvas" width="400" height="400"></canvas>
        </div>
    </div>
    <div class="nn-controls">
        <div class="nn-toggle-row">
            <div class="nn-toggle-group">
                <span id="nnLabelEvo" class="nn-toggle-label inactive">Evolution</span>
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
                <label class="nn-speed-label" for="nnSpeedRange">Speed: <span id="nnSpeedVal" style="color:#4fc3f7">5</span>x</label>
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

*Click on the right panel to move the target. In mini-batch mode, the click becomes a "test" — the network continues to train on random targets and you can test in real-time how well it has generalized.*

*Slow the speed down to 0.25x to see how the weights and the thickness of the lines change during the simulation. I find it fascinating.*

## Ballistics

Imagine a cannon placed in the bottom left corner of a screen. Somewhere on the canvas there is a target. The neural network must discover two numbers — an angle and a force — such that the projectile, following a trivial gravitational parabola, passes as close as possible to the center of the target.

The input is simple: the normalized (x, y) coordinates of the target. The output are two raw values that, passed through a sigmoid function, become an angle (between 3° and 86°) and a force (between 5 and 45 units). No ballistic formula is coded into the network. No one tells it how gravity works. **It has to figure it out on its own**.

## Anatomy of an artificial neuron

An artificial neuron does exactly three things:

1. It takes all its inputs and multiplies them by their respective **weights** — numbers representing "how much I care about this signal".
2. It sums everything up and adds a **bias** — an offset that shifts the working point of the neuron, determining how easily it activates even in the absence of a strong signal.
3. In hidden layers, an **activation function**, here the hyperbolic tangent, squashes the result between −1 and +1. The output layer is linear.

Here is what a single neuron in the first hidden layer of our network actually does:

> output = tanh(x × weight_x + y × weight_y + bias)

Two multiplications, two additions, one function. There is no "reasoning" here, there is no "understanding". And yet, when you connect enough of these nodes and find the right weights, the system *works*.

## Two strategies to learn

The simulation implements two radically different approaches to find the right weights, and it is by comparing them that something interesting emerges.

### Evolution: blind guessing

The first method is inspired by biological evolution. It works like this: take the current network, make a copy, randomly change some weights (mutation), and see if the copy does better than the original. If yes, the copy becomes the new champion. If not, discard it and try again.

No calculations, no direction. Just random generation and selection. It is exactly the Darwinian mechanism: blind variation and non-blind selection. It doesn't know *why* a change worked — it just knows that it worked.

### Backpropagation: following the gradient

The second method is true backpropagation, the algorithm that made modern deep learning possible. The idea is conceptually elegant: instead of going blind, **calculate in which direction to adjust each weight to reduce the error**.

There’s a technical wrinkle. I can differentiate the network analytically. For the shot, I measure the distance to the target at each step of the flight and take the minimum. A small change in angle can change which step is closest. At that point the derivative can jump.

The solution is a hybrid approach: we use **numerical differences** to understand how the two network outputs (raw angle and force) affect the distance from the target — we perturb each output by a microscopic amount ε and measure how the error changes. Once we have obtained these "external" gradients, we propagate them backwards **analytically** through the network using the chain rule and the derivative of the hyperbolic tangent: `tanh'(z) = 1 - tanh²(z)`.

The result is that every single weight receives a precise instruction: "move by this much in this direction". It's not a guess — it's a calculated descent along the error surface.

## From singular to general: the mini-batch

If the network keeps hitting the same target, how can I tell whether it learned anything useful for the next shot?

Switch on mini-batch mode. At each step I draw a new group of targets. For backpropagation I compute the gradients at the same starting weights and apply one averaged update. For evolution I test the network and its mutated copy on the same targets and keep the one with the smaller mean distance.

Now click anywhere. **PROBE** is how far the shot misses that point. **BATCH** is the mean distance on the latest group. If the network does well on new targets too, that’s evidence of generalization.

It is the difference between memorizing the answers of a single exercise and understanding the general method.

---

## The fourth wound

Let's go back to the starting point. What is inside this network that "learns to shoot"? Multiplications of decimal numbers, additions, hyperbolic tangents, and a recursive rule to adjust the coefficients. Nothing more. Yet the system can *generalize*: it learns ballistics without anyone having explained gravity to it.

In the default 2 → 4 → 4 → 2 network I count 2 × 4 + 4 × 4 + 4 × 2 = **32 weights**. Add 4 + 4 + 2 = **10 biases** and we get **42 parameters**. Large language models have a different architecture and task, and can have billions of parameters.

And when that mechanism, scaled up, produces something that we can no longer distinguish from human thought, the question is not "how is it possible that a machine thinks?" but rather: "what is thought really, if multiplications and additions are enough?"

The fourth narcissistic wound is not that machines surpass us. It is that they show us the mechanics of what we thought was magic.
