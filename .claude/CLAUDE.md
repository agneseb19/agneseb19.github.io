# Istruzioni del progetto: portfolio agneseb19.github.io

Sito statico pubblicato con GitHub Pages dal ramo `main` (build Jekyll classica: le cartelle che iniziano con il punto, come questa, non vengono pubblicate).

## Pre-rendering dei contenuti (obbligatorio)

`assets/data.js` è l'unica fonte dei dati: progetti (`window.PROJECTS`), competenze (`window.SKILLS`) e lingue (`window.LANGS`).
Lo script `tools/prerender.mjs` li scrive nell'HTML statico, così motori di ricerca e strumenti AI li leggono senza eseguire JavaScript:

- `index.html`: le 5 schede della home, i contatori, competenze, lingue e JSON-LD (Person, WebSite, ProfilePage);
- `portfolio/index.html`: filtri, tutti i lavori e JSON-LD (CollectionPage con ItemList);
- `index.html` e `preventivo/index.html`: il parametro `?v=` di `assets/data.js`, cioè un hash del suo contenuto.

Il contenuto tra i marcatori `<!-- prerender:NOME -->` e `<!-- /prerender:NOME -->` è generato: non modificarlo a mano. Il JavaScript delle pagine non crea più quei contenuti, usa i nodi già presenti.

**Dopo ogni modifica ad `assets/data.js` (aggiungere, modificare, riordinare o rimuovere un progetto, una competenza o una lingua), sempre e senza aspettare che venga chiesto:**

1. `node tools/prerender.mjs`: rigenera l'HTML e la versione di `data.js`;
2. `node tools/prerender.mjs --check`: deve rispondere "HTML statico allineato con assets/data.js";
3. includi nel commit `assets/data.js` insieme a `index.html`, `portfolio/index.html` e `preventivo/index.html`.

Lo stesso vale quando cambiano title o meta description di home o portfolio: i dati strutturati li leggono dal `<head>`, quindi va rieseguito il punto 1.

Protezioni già attive:

- `.githooks/pre-commit` blocca il commit se l'HTML non è allineato (si attiva su ogni copia del repository con `git config core.hooksPath .githooks`);
- `.github/workflows/prerender-check.yml` ripete il controllo a ogni push;
- il generatore si ferma senza scrivere nulla se i dati non sono validi (campi mancanti, id duplicati, link non https, file multimediali inesistenti) e avvisa se manca un progetto usato come esempio dal configuratore (`examples` in `preventivo/preventivo.js`).

## SEO

- Nome del sito: **AB Sitelab**. Identità professionale: **Agnese Barnaba**, web designer e front-end developer.
- Nei dati strutturati, "Progetto reale" spetta solo ai siti realizzati per attività reali. Concept e redesign dimostrativi restano "Concept" o "Redesign", senza committenti o organizzazioni.
- `sitemap.xml` contiene solo URL canonici e indicizzabili. Non inserire pagine `noindex`, demo (`demo-hero/`), copie obsolete (`projects/`) né progetti di clienti ancora in sviluppo.
- `robots.txt` non blocca nulla perché vale per tutto il dominio, compresi gli altri repository di progetto: per escludere una pagina si usa `<meta name="robots" content="noindex">`.
- Title e meta description esistenti si cambiano solo con l'approvazione di Agnese.
