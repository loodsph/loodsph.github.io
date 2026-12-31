---
layout: post
title: "The only safe investment (?)"
seo_title: "Investing in real estate: is buying a house worth it? ISTAT data analysis"
date: 2026-01-11 22:00:00 +0100
categories: [finanza]
tags: [immobiliare, inflazione, dataviz, javascript]
description: "I'm demolishing the property myth."
seo_description: "From 2010 to 2023, Italian house prices fell 8.3%, or 28.7% after inflation. An interactive chart of ISTAT data, including Milan and Rome."
pixel_icon: "mario.png"
smooth_image: true
lang: en
ref: real-estate
redirect_from:
  - /economia/coding/2026/01/11/real-estate-en.html
image:
  path: /assets/social/real-estate-en.png
  width: 1200
  height: 630
---

I'll try to tread carefully on this topic. In Italy, property ownership is almost a religion. A creed is dogmatic by definition, and analysing dogmas is one of the objectives here.
<br>
<br>
I don't understand this idea that a house is a fundamental thing, a life goal, because with renting you're "throwing money away." There are a thousand resources, even quite accessible ones, that debunk this myth (for example **Ben Felix** has made various [videos](https://www.youtube.com/watch?v=lBG-g1CKfgs) and articles on the subject). It was pretty true in the '80s. That world no longer exists.
<br>
<br>
I compared house prices between 2010 and 2023 with what the same money could buy.

### The Interactive Observatory

Below I've embedded the script I wrote.
The chart shows the brutal difference between **Nominal Value** (what you read on the cheque) and **Real Value** (what actually matters, stripped of inflation).

{% include chartjs.html %}
<link rel="stylesheet" href="/assets/css/widgets.css">

<div id="chart-container-wrapper" class="not-prose my-8 bg-gray-900 text-gray-100 rounded-xl overflow-hidden shadow-2xl border border-gray-700 font-sans">
    
    <div class="p-6 md:p-8">
        <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-white mb-1">Market Simulator</h3>
            <p class="text-gray-400 text-sm">House prices and Italian inflation · 2010–2023 · ISTAT / World Bank</p>
        </div>

        <div class="bg-gray-800 rounded-xl border border-gray-700 p-5 mb-6">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
                <div>
                    <label for="areaSelect" class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Geographic Area</label>
                    <div class="relative text-gray-900">
                        <select id="areaSelect" class="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:ring-2 focus:ring-blue-500"></select>
                    </div>
                </div>
                <div>
                    <label for="typeSelect" class="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Type</label>
                    <div class="relative text-gray-900">
                        <select id="typeSelect" class="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:ring-2 focus:ring-blue-500">
                            <option value="Totale">Total Dwellings</option>
                            <option value="Nuove">New Dwellings</option>
                            <option value="Esistenti">Existing Dwellings</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label for="baseYearSelect" class="block text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">Base Year</label>
                    <div class="relative text-gray-900">
                        <select id="baseYearSelect" class="w-full p-2 bg-gray-700 border border-blue-500/50 rounded text-white focus:ring-2 focus:ring-blue-500">
                            <option value="2010">2010</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <div class="bg-gray-800 rounded-xl border border-gray-700 p-4 mb-6 relative" style="height: 350px;">
            <canvas id="myChart" role="img" aria-label="Nominal and real house price indices"></canvas>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div class="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <h4 class="font-bold text-blue-400 mb-1">Convergence</h4>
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

### How to read the data

1.  **The Blue Line (Nominal Value):** It's the "sticker price." It's the figure you write on the cheque. If you bought a house in 2010 for €200,000 and today it's worth €210,000, the blue line tells you that you've made a profit. Hooray!
2.  **The Red Line (Real Value):** This is the line that really matters. It's the value of the house stripped of inflation.

We see a higher number and think we're rich. But if in the meantime the cost of bread, petrol, and utility bills has doubled...

From 2010 to 2023, Italian house prices fell **8.3%** in nominal terms and **28.7%** in real terms. That tells us how much purchasing power the sale price retained. To assess the return on ownership we also need rent earned or saved, interest, taxes and maintenance.

### "Yeah, but Milan..."

<button onclick="setChartParams('Milano')" class="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ml-2 transition-all">
    👉 See Milan chart
</button>

Milan house prices rose **23.6%** from 2010 to 2023. Italian consumer prices rose **28.6%** over the same period. Where does that leave the red line? At 96.1 if we start at 100 in 2010. In real terms that’s a **3.9%** decline overall, **3.1%** for new homes and **4.1%** for existing ones.

Without even considering that an investment plays out over at least twenty years. How do you predict the property market of a place — indeed, of a neighbourhood — twenty years ahead?

Over the same period, the real decline was **39.7%** in Rome and **25.4%** in the South and Islands.
<button onclick="setChartParams('Roma')" class="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ml-2 transition-all">
    📉 See Rome
</button>

---

### Conclusions

I'm not saying you shouldn't buy a house or that there aren't situations — financial or personal — where it makes economic sense. Having a roof over your head is emotional security and a real convenience, but it's not automatically a "great investment." In fact, *imho*, it shouldn't really be considered an investment at all: **it's an expense**.
<br>
<br>
“I sold my house ten years later for the same price. At least I got my money back.” Take 2013 to 2023. The same sum bought **16.7%** less at the end of those ten years. And there’s another question the chart leaves open. What would ten years of rent on that house have cost?
<br>
<br>
_There'd be a thousand other considerations to make: the usefulness of historical series for predicting the future, the idea of tying yourself hand and foot to a single asset..._

#### Sources
* [ISTAT house prices, Q4 2023](https://www.istat.it/it/files/2024/03/CS-abitazioni-Q42023.pdf). I use annual averages from tables 3, 6 and 9, with 2015 as the base. For regions and cities I derive the 2010 index from the 2023/2010 changes in tables 7 and 10, rounded to one decimal. The 2023 figures were provisional in this release. Lines connect available observations. Years without markers have no observation.
* [World Bank, Italian consumer prices](https://data.worldbank.org/indicator/FP.CPI.TOTL?locations=IT), the same series as in the [gold article]({% post_url 2026-03-25-oro-en %}). I multiply the nominal index by the ratio of consumer prices in the base year to those in the observation year.
