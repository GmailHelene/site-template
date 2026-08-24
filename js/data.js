/* Offline-reserve hvis siden åpnes uten server. Den ekte kilden er
   content/innhold.json (redigeres via Studio-portalen). */
window.SITE_DATA = {
  info: { navn: "Bedriftsnavn", slagord: "Kort slagord her", kortBeskrivelse: "En kort, innbydende setning." },
  tjenester: [
    { tittel: "Tjeneste 1", beskrivelse: "Beskrivelse." },
    { tittel: "Tjeneste 2", beskrivelse: "Beskrivelse." }
  ],
  apningstider: [{ dag: "Mandag-fredag", tid: "09-17" }],
  omOss: "Skriv litt om bedriften her."
};
