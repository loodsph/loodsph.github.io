# loodsph.github.io

Il sorgente di [The Stack Trace](https://loodsph.github.io), il mio blog su scienza, finanza e pensiero critico.

## Avviarlo in locale

```sh
bundle install
bundle exec jekyll serve --livereload
```

Il sito si apre su <http://localhost:4000>.

## Scrivere un articolo

Ogni articolo esiste in italiano e in inglese, con lo stesso `ref` e `lang: it` / `lang: en`.
Le categorie ammesse sono quelle in [`_data/categories.yml`](_data/categories.yml): non finiscono
negli URL, che hanno la forma `/anno/mese/giorno/nome-del-file.html`.

Per l'anteprima social, dopo aver scritto il front matter:

```sh
python3 _tools/social_cards.py
```

genera `assets/social/<slug>.png`, da richiamare nel front matter con:

```yaml
image:
  path: /assets/social/<slug>.png
  width: 1200
  height: 630
```

## Test

A ogni push GitHub Actions compila il sito e lancia i test ([`ci.yml`](.github/workflows/ci.yml)).
Una volta a settimana controlla i link esterni ([`links.yml`](.github/workflows/links.yml)).
In locale:

```sh
bundle exec jekyll build
python3 _tests/local_assets.py _site     # risorse e link interni
python3 _tests/posts.py                  # front matter, categorie, traduzioni, immagini
python3 _tests/numeri_articoli.py        # cifre nel testo coerenti con _data
node --test _tests/*.test.cjs            # modelli JavaScript
```
