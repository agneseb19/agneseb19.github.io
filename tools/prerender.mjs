#!/usr/bin/env node
/* Pre-rendering statico del portfolio.
   Legge assets/data.js (unica fonte dei dati) e scrive nell'HTML, tra i marcatori
   <!-- prerender:NOME --> ... <!-- /prerender:NOME -->, lo stesso markup che prima
   veniva creato dal JavaScript, più i dati strutturati JSON-LD.

   Aggiorna anche il parametro ?v= di assets/data.js in index.html con un hash del suo contenuto,
   così i browser scaricano sempre i dati che corrispondono all'HTML.

   node tools/prerender.mjs          aggiorna index.html e portfolio/index.html
   node tools/prerender.mjs --check  non scrive nulla; esce con errore se l'HTML non è allineato */

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://agneseb19.github.io/";
const HOME_COUNT = 5; /* in home solo gli ultimi 5 lavori */

/* ---------- dati ---------- */
const DATA_SRC = readFileSync(join(ROOT, "assets/data.js"), "utf8");
const DATA_VERSION = createHash("sha256").update(DATA_SRC).digest("hex").slice(0, 10);
const sandbox = { window: {} };
vm.runInNewContext(DATA_SRC, sandbox);
const { PROJECTS, SKILLS, LANGS } = sandbox.window;

/* ---------- controllo dei dati: meglio fermarsi che pubblicare schede rotte ---------- */
const errors = [];
if (!Array.isArray(PROJECTS) || !PROJECTS.length) errors.push("window.PROJECTS deve essere un elenco non vuoto");
if (!Array.isArray(SKILLS) || !Array.isArray(LANGS)) errors.push("window.SKILLS e window.LANGS devono essere elenchi");
const ids = new Set();
(Array.isArray(PROJECTS) ? PROJECTS : []).forEach((p, i) => {
  const who = "progetto " + (i + 1) + (p && p.id ? " (" + p.id + ")" : "");
  for (const k of ["id", "name", "type", "short", "status", "poster", "video", "posterMobile", "videoMobile"]) {
    if (typeof p[k] !== "string" || !p[k].trim()) errors.push(who + ": manca il campo " + k);
  }
  for (const k of ["tags", "links", "text"]) if (!Array.isArray(p[k])) errors.push(who + ": " + k + " deve essere un elenco");
  if (ids.has(p.id)) errors.push(who + ": id duplicato");
  ids.add(p.id);
  (p.links || []).forEach(l => { if (!l || !/^https:\/\//.test(l.href) || !l.label) errors.push(who + ": link non valido"); });
  for (const k of ["poster", "video", "posterMobile", "videoMobile"]) {
    if (typeof p[k] === "string" && !existsSync(join(ROOT, p[k].split("?")[0]))) errors.push(who + ": file inesistente " + p[k]);
  }
});
if (errors.length) {
  console.error("assets/data.js non valido:\n  - " + errors.join("\n  - "));
  process.exit(1);
}

/* il configuratore dei preventivi usa alcuni progetti come esempi: avvisa se uno manca */
const examples = (readFileSync(join(ROOT, "preventivo/preventivo.js"), "utf8").match(/const examples = \{([\s\S]*?)\}/) || [, ""])[1];
for (const [, id] of examples.matchAll(/:\s*'([^']+)'/g)) {
  if (!ids.has(id)) console.warn("Attenzione: il preventivo usa il progetto \"" + id + "\" come esempio, ma non è più in assets/data.js (preventivo/preventivo.js)");
}

const pad = n => String(n).padStart(2, "0");
const abs = path => SITE + path.replace(/^\.?\//, "");
/* testo e attributi: i caratteri speciali dei dati non possono rompere il markup */
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- categorie del portfolio (dal "type" di ogni progetto) ---------- */
const catOf = p => /REALE/.test(p.type) ? "reali" : /REDESIGN/.test(p.type) ? "redesign" : "concept";
const CATS = [["tutti", "Tutti"], ["reali", "Progetti reali"], ["concept", "Concept"], ["redesign", "Redesign"]];
const KIND = { reali: "Progetto reale", concept: "Concept", redesign: "Redesign" };
const count = c => c === "tutti" ? PROJECTS.length : PROJECTS.filter(p => catOf(p) === c).length;
const stateOf = p => /ONLINE A BREVE/.test(p.type) ? "A breve online" : /sviluppo|in corso/i.test(p.status) ? "In sviluppo" : "Online";
const official = p => /SITO UFFICIALE/.test(p.type);
const clean = u => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").split("?")[0];

/* ---------- markup: identico a quello che creava il JavaScript delle pagine ---------- */
const homeCards = PROJECTS.slice(0, HOME_COUNT).map((p, i) =>
  '<button type="button" class="card" data-i="' + i + '" aria-label="Apri ' + esc(p.name) + '">' +
  '<div class="card-media"><video muted loop playsinline preload="' + (i < 2 ? "auto" : "metadata") + '" poster="' + esc(p.poster) + '" src="' + esc(p.video) + '"></video>' +
  '<span class="tag"><i></i>Anteprima</span><span class="open">Apri progetto →</span></div>' +
  '<div class="card-info"><span class="n">' + pad(i + 1) + '</span><div><h3>' + esc(p.name) + '</h3><p>' + esc(p.short) + '</p></div></div>' +
  "</button>").join("");

const skills = SKILLS.map((s, i) => '<article class="skill rv"><span class="n">' + pad(i + 1) + '</span><h3>' + esc(s[0]) + '</h3><div class="chips">' + s[1].map(c => "<span>" + esc(c) + "</span>").join("") + "</div></article>").join("");

const langs = LANGS.map(l => '<div class="lang rv"><b>' + esc(l[0]) + '</b><div class="lvl">' + esc(l[1]) + '</div><div class="bar"><i style="--w:' + Number(l[2]) + '%"></i></div></div>').join("");

const filters = CATS.filter(c => count(c[0])).map((c, i) =>
  '<button type="button" data-cat="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + c[1] + "<sup>" + count(c[0]) + "</sup></button>").join("");

const works = PROJECTS.map((p, i) => {
  const live = p.links[0];
  const c = catOf(p);
  const media =
    '<div class="work-media">' +
    '<img src="../' + esc(p.poster) + '" alt="Anteprima del sito ' + esc(p.name) + '" loading="' + (i < 2 ? "eager" : "lazy") + '" width="1600" height="1000">' +
    '<video muted loop playsinline preload="none" data-src="../' + esc(p.video) + '"></video>' +
    (official(p) ? '<span class="kind reali official"><i></i>Sito ufficiale · online</span>'
      : c === "reali" ? '<span class="kind reali"><i></i>Progetto reale · ' + stateOf(p).toLowerCase() + "</span>" : "") +
    "</div>";
  const info =
    '<div class="work-info"><span class="n">' + pad(i + 1) + "</span><div><h2>" + esc(p.name) + "</h2>" +
    '<p class="cat">' + esc(p.short) + "</p>" +
    (live ? '<span class="url">' + esc(clean(live.href)) + " <span>↗</span></span>" : "") + "</div>" +
    (live ? '<span class="arr" aria-hidden="true">↗</span>' : "") + "</div>";
  const inner = media + info;
  return '<li data-cat="' + c + '">' + (live
    ? '<a class="work" data-id="' + esc(p.id) + '" href="' + esc(live.href) + '" target="_blank" rel="noopener" aria-label="' + esc(p.name) + ' — apri il sito in una nuova scheda">' + inner + "</a>"
    : '<div class="work" data-id="' + esc(p.id) + '">' + inner + "</div>") + "</li>";
}).join("");

/* ---------- dati strutturati: solo informazioni visibili sulle pagine ---------- */
/* nome e descrizione delle pagine si leggono dal loro <head>: i dati strutturati restano allineati ai metadati */
const unescape = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const headOf = file => {
  const html = readFileSync(join(ROOT, file), "utf8");
  const title = html.match(/<title>([^<]*)<\/title>/);
  const desc = html.match(/<meta name="description" content="([^"]*)">/);
  if (!title || !desc) throw new Error(file + ": mancano <title> o meta description");
  return { title: unescape(title[1].trim()), description: unescape(desc[1].trim()) };
};
const HOME_HEAD = headOf("index.html");
const PORTFOLIO_HEAD = headOf("portfolio/index.html");

const SITE_NAME = "AB Sitelab";
const PERSON_ID = SITE + "#person";
const WEBSITE_ID = SITE + "#website";
const UNIVERSITY = { "@type": "CollegeOrUniversity", name: "Università degli Studi di Roma Tor Vergata" };

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Agnese Barnaba",
  url: SITE,
  image: abs("images/profile.png"),
  jobTitle: "Web designer & front-end developer",
  description: "Progetto e sviluppo siti web animati su misura, esperienze 3D e interfacce interattive. Freelance a Colleferro, per clienti in tutta Italia e all'estero.",
  homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Colleferro", addressRegion: "Lazio", addressCountry: "IT" } },
  email: "mailto:agnese.barnaba19@gmail.com",
  brand: { "@type": "Brand", name: SITE_NAME, alternateName: "A/B SiteLab", logo: abs("assets/brand/logo-ab-sitelab.jpg") },
  alumniOf: UNIVERSITY,
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: "Laurea in Lingue nella Società dell'Informazione",
    recognizedBy: UNIVERSITY
  },
  knowsAbout: [...new Set(SKILLS.flatMap(s => s[1]))],
  knowsLanguage: LANGS.map(l => ({ "@type": "Language", name: l[0] })),
  sameAs: [
    "https://www.instagram.com/ab.sitelab/",
    "https://www.linkedin.com/in/agnese-barnaba-4b5944252/",
    "https://github.com/agneseb19"
  ]
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE,
  name: SITE_NAME,
  alternateName: "A/B SiteLab",
  description: HOME_HEAD.description,
  inLanguage: "it-IT",
  publisher: { "@id": PERSON_ID }
};

/* il genere riprende le etichette visibili nel portfolio (filtri e badge):
   "Progetto reale" solo per i siti realizzati per un'attività reale; gli altri restano concept o redesign */
const work = p => {
  const item = {
    "@type": "CreativeWork",
    name: p.name,
    description: p.short,
    genre: KIND[catOf(p)],
    image: abs(p.poster),
    inLanguage: "it-IT",
    creator: { "@id": PERSON_ID }
  };
  if (p.links[0]) item.url = p.links[0].href;
  return item;
};

/* attività di servizio senza sede aperta al pubblico: niente indirizzo stradale, solo zona servita */
const service = {
  "@type": "ProfessionalService",
  "@id": SITE + "#service",
  name: SITE_NAME,
  url: SITE,
  image: abs("assets/brand/logo-ab-sitelab.jpg"),
  description: "Realizzazione di siti web animati e su misura, freelance. Lavoro da Colleferro con clienti in tutta Italia e all'estero.",
  founder: { "@id": PERSON_ID },
  serviceType: ["Realizzazione siti web", "Siti web animati", "Web design", "Sviluppo front-end"],
  areaServed: [
    ...["Colleferro", "Valmontone", "Artena", "Segni", "Velletri", "Labico", "Roma"].map(name => ({ "@type": "City", name })),
    { "@type": "Country", name: "Italia" }
  ]
};

const homeLd = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    website,
    service,
    {
      "@type": "ProfilePage",
      "@id": SITE + "#webpage",
      url: SITE,
      name: HOME_HEAD.title,
      description: HOME_HEAD.description,
      inLanguage: "it-IT",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID }
    }
  ]
};

const portfolioLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": SITE + "portfolio/#webpage",
      url: SITE + "portfolio/",
      name: PORTFOLIO_HEAD.title,
      description: PORTFOLIO_HEAD.description,
      inLanguage: "it-IT",
      isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, url: SITE, name: website.name },
      author: { "@type": "Person", "@id": PERSON_ID, name: person.name, url: SITE },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: work(p) }))
      }
    }
  ]
};

/* "<" diventa <: il JSON resta valido e non può chiudere il tag <script> */
const ld = data => '<script type="application/ld+json">\n' + JSON.stringify(data, null, 1).replace(/</g, "\\u003c") + "\n</script>";

/* ---------- scrittura tra i marcatori ---------- */
const PAGES = {
  "index.html": {
    "jsonld": ld(homeLd),
    "home-cards": homeCards,
    "home-count": pad(Math.min(HOME_COUNT, PROJECTS.length)),
    "home-count-pv": pad(Math.min(HOME_COUNT, PROJECTS.length)),
    "skills": skills,
    "langs": langs
  },
  "portfolio/index.html": {
    "jsonld": ld(portfolioLd),
    "filters": filters,
    "works": works
  },
  /* il preventivo usa assets/data.js per gli esempi: qui si aggiorna solo la versione dello script */
  "preventivo/index.html": {}
};
/* pagine che caricano assets/data.js e devono averne la versione aggiornata */
const LOADS_DATA = ["index.html", "preventivo/index.html"];
const DATA_SRC_RE = /(src="(?:\.\.\/)?assets\/data\.js)(?:\?v=[^"]*)?(")/g;

const check = process.argv.includes("--check");
const stale = [];

for (const [file, blocks] of Object.entries(PAGES)) {
  const path = join(ROOT, file);
  const before = readFileSync(path, "utf8");
  let html = before;
  for (const [name, content] of Object.entries(blocks)) {
    const re = new RegExp("(<!-- prerender:" + name + " -->)[\\s\\S]*?(<!-- /prerender:" + name + " -->)");
    if (!re.test(html)) throw new Error(file + ": marcatore prerender:" + name + " non trovato");
    html = html.replace(re, (_, open, close) => open + content + close);
  }
  /* versione di assets/data.js = hash del contenuto */
  if (LOADS_DATA.includes(file) && !DATA_SRC_RE.test(html)) throw new Error(file + ": riferimento ad assets/data.js non trovato");
  html = html.replace(DATA_SRC_RE, (_, open, close) => open + "?v=" + DATA_VERSION + close);
  if (html === before) continue;
  if (check) stale.push(file);
  else { writeFileSync(path, html); console.log("aggiornato " + file); }
}

if (check && stale.length) {
  console.error("HTML statico non allineato con assets/data.js: " + stale.join(", ") + "\nEsegui: node tools/prerender.mjs");
  process.exit(1);
}
if (check) console.log("HTML statico allineato con assets/data.js");
