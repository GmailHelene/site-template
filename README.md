# Nettside-mal (site-template)

Generell, elegant one-page mal som klones for hver nye kunde via Studio-portalen.
Innholdet ligger i `content/innhold.json` og redigeres i portalen (ingen koding).

## Slik brukes den
1. Push denne mappen til GitHub som repoet **`site-template`**.
2. GitHub → repoets **Settings** → hak av **«Template repository»**.
3. I `.env` for Studio-portalen, sett:
   ```
   TEMPLATE_REPO_OWNER=GmailHelene
   TEMPLATE_REPO_NAME=site-template
   GITHUB_OWNER=GmailHelene
   ```
4. I portalen: «+ Ny side» → hak av **«Opprett GitHub-repo automatisk fra mal»**.

## Skjemaet (lim inn i portalen ved «Ny side» – allerede forhåndsutfylt)
```json
[
  {"name":"info","label":"Generell info","type":"object","fields":[
    {"name":"navn","label":"Bedriftsnavn","type":"string"},
    {"name":"slagord","label":"Slagord","type":"string"},
    {"name":"kortBeskrivelse","label":"Kort beskrivelse","type":"text"},
    {"name":"telefon","label":"Telefon","type":"string"},
    {"name":"epost","label":"E-post","type":"string"},
    {"name":"adresseGate","label":"Gateadresse","type":"string"},
    {"name":"adressePostnr","label":"Postnr/sted","type":"string"},
    {"name":"bookingUrl","label":"Booking-lenke","type":"string"},
    {"name":"instagram","label":"Instagram","type":"string"},
    {"name":"facebook","label":"Facebook","type":"string"},
    {"name":"logo","label":"Logo","type":"image"},
    {"name":"bilde","label":"Bilde (Om oss)","type":"image"}
  ]},
  {"name":"tjenester","label":"Tjenester","type":"list","itemLabel":"Tjeneste","fields":[
    {"name":"tittel","label":"Tittel","type":"string"},
    {"name":"beskrivelse","label":"Beskrivelse","type":"text"},
    {"name":"pris","label":"Pris (valgfritt)","type":"string"}
  ]},
  {"name":"apningstider","label":"Åpningstider","type":"list","itemLabel":"Dag","fields":[
    {"name":"dag","label":"Dag","type":"string"},
    {"name":"tid","label":"Tid","type":"string"}
  ]},
  {"name":"omOss","label":"Om oss-tekst","type":"text"}
]
```

## Galleri (flere bilder)
Vil du ha et bildegalleri, legg til dette feltet i skjemaet – editoren håndterer det automatisk:
```json
{"name":"galleri","label":"Bildegalleri","type":"list","itemLabel":"Bilde","fields":[
  {"name":"bilde","label":"Bilde","type":"image"}
]}
```

---
Laget av [helene.cloud](https://helene.cloud)
