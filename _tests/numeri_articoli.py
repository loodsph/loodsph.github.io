"""Ricalcola dai file in _data le cifre citate nel testo degli articoli: python3 _tests/numeri_articoli.py

Se cambiano i dati e non il testo, o il contrario, il test fallisce.
Il calcolo dell'oro ripete quello di _includes/gold-chart.html.
"""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
errors = []


def fmt(value, decimals, lang):
    s = f"{value:,.{decimals}f}"
    return s if lang == "en" else s.replace(",", "_").replace(".", ",").replace("_", ".")


def expect(post, lang, values):
    text = (ROOT / "_posts" / post).read_text(encoding="utf-8")
    for label, value, decimals in values:
        shown = fmt(value, decimals, lang)
        if shown not in text:
            errors.append(f"{post}: {label} dai dati vale {shown}, ma nel testo non compare")


# L'oro non è quello che pensi
years = {row["year"]: row for row in json.loads((ROOT / "_data" / "market_years.json").read_text())}
last = years[max(years)]


def euro(row, key, real):
    per_usd = row["localPerUSD"] / 1936.27 if row["year"] < 1999 else row["localPerUSD"]
    value = row[key] * per_usd
    return value * last["itCPI"] / row["itCPI"] if real else value


y1980 = years[1980]
gold_real_1980 = euro(y1980, "goldUSD", True)
recovery = next(y for y in sorted(years) if y > 1980 and euro(years[y], "goldUSD", True) > gold_real_1980)
gold_values = [
    ("l'oro nel 2025", euro(years[2025], "goldUSD", True), 0),
    ("l'inflazione cumulata 1970–2025", last["itCPI"] / years[1970]["itCPI"], 1),
    ("l'oro nominale del 1980", euro(y1980, "goldUSD", False), 0),
    ("l'oro reale del 1980", gold_real_1980, 0),
    (f"l'oro reale del {recovery}", euro(years[recovery], "goldUSD", True), 0),
    ("gli anni di recupero dell'oro", recovery - 1980, 0),
    ("l'argento nominale del 1980", euro(y1980, "silverUSD", False), 2),
    ("l'argento reale del 1980", euro(y1980, "silverUSD", True), 2),
    (f"l'argento del {last['year']}", euro(last, "silverUSD", False), 2),
]
expect("2026-03-25-oro.md", "it", gold_values)
expect("2026-03-25-oro-en.md", "en", gold_values)

for real in (False, True):
    peak = max(years, key=lambda y: euro(years[y], "goldUSD", real))
    if peak != 2025:
        errors.append(f"Oro: verificare il massimo del 2025 (anno calcolato {peak}, reale={real})")

# Prezzi delle abitazioni. I prospetti territoriali riportano le variazioni 2023/2010.
areas = {entry["area"]: entry for entry in json.loads((ROOT / "_data" / "house_prices.json").read_text())}
inflation = years[2023]["itCPI"] / years[2010]["itCPI"]
national = areas["Italia"]["index"]
ratio = national["2023"][0] / national["2010"][0]
housing_values = [
    ("calo nominale Italia", 100 * (1 - ratio), 1),
    ("calo reale Italia", 100 * (1 - ratio / inflation), 1),
    ("inflazione 2010–2023", 100 * (inflation - 1), 1),
    ("aumento nominale Milano", areas["Milano"]["change2010to2023"][0], 1),
    ("perdita di potere d'acquisto 2013–2023", 100 * (1 - years[2013]["itCPI"] / years[2023]["itCPI"]), 1),
]
for area, column in [("Milano", 0), ("Milano", 1), ("Milano", 2), ("Roma", 0), ("Sud e Isole", 0)]:
    change = areas[area]["change2010to2023"][column]
    real_index = (100 + change) / inflation
    housing_values.append((f"calo reale {area} (colonna {column})", 100 - real_index, 1))
    if area == "Milano" and column == 0:
        housing_values.append(("indice reale Milano", real_index, 1))
for lang, suffix in [("it", ""), ("en", "-en")]:
    expect(f"2026-01-06-real-estate{suffix}.md", lang, housing_values)
    expect(f"2026-05-02-tagliatelle{suffix}.md", lang, [
        ("frazione di acqua sul peso totale", 100 * (13 + 50 * 0.75) / 150, 1)
    ])

# Decisioni nei momenti di crisi
panic = json.loads((ROOT / "_data" / "panic_selling.json").read_text())
sessions = sum(year["sessions"] for year in panic["years"])
panic_values = [
    ("il numero di sedute", sessions, 0),
    ("la quota delle dieci sedute migliori", 100 * 10 / sessions, 2),
]
expect("2026-04-08-panic-selling.md", "it", panic_values)
expect("2026-04-08-panic-selling-en.md", "en", panic_values)

if errors:
    print("\n".join(errors))
    sys.exit(1)
print("Cifre di oro, abitazioni, tagliatelle e panic selling coerenti con i dati.")
