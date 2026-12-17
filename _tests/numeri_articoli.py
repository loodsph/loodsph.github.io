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
print("Cifre di oro e panic selling coerenti con i dati.")
