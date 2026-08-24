/* Generell mal-logikk. Leser content/innhold.json (det portalen redigerer).
   Støtter forhåndsvisning fra Studio-portalen via postMessage. */
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  const inPreview = window.parent !== window && location.hash.indexOf("preview") !== -1;
  if (inPreview) {
    window.addEventListener("message", (e) => {
      const m = e.data;
      if (m && m.type === "studioportal-preview") render(m.content || {});
    });
    try { window.parent.postMessage({ type: "studioportal-ready" }, "*"); } catch (e) {}
  } else {
    fetch("content/innhold.json", { cache: "no-store" })
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(render)
      .catch(() => render(window.SITE_DATA || {}));
  }

  function render(D) {
    D = D || {};
    const info = D.info || {};
    const setText = (sel, t) => $$(sel).forEach((el) => { if (t) el.textContent = t; });

    setText("[data-navn]", info.navn);
    setText("[data-slagord]", info.slagord);
    setText("[data-kort]", info.kortBeskrivelse);
    const omEl = $("[data-omoss]");
    if (omEl) omEl.innerHTML = D.omOss || ""; // støtter rik tekst

    // Skjul hele kontaktraden når feltet mangler, så tomme felt ikke gir løse komma på siden.
    const hideRow = (el) => { const rad = el.closest("li"); if (rad) rad.hidden = true; };
    const adresse = [info.adresseGate, info.adressePostnr].filter(Boolean).join(", ");
    $$("[data-adresse]").forEach((el) => { if (adresse) { el.textContent = adresse; } else hideRow(el); });
    $$("[data-tel]").forEach((a) => { if (info.telefon) { a.textContent = info.telefon; a.href = "tel:" + info.telefon.replace(/\s/g, ""); } else hideRow(a); });
    $$("[data-epost]").forEach((a) => { if (info.epost) { a.textContent = info.epost; a.href = "mailto:" + info.epost; } else hideRow(a); });

    const cta = $("[data-cta]");
    if (cta && info.bookingUrl) { cta.href = info.bookingUrl; cta.target = "_blank"; cta.rel = "noopener"; cta.textContent = "Bestill time"; }

    const cards = $("#tjenesteCards");
    if (cards && Array.isArray(D.tjenester)) {
      cards.innerHTML = D.tjenester.map((t) => `
        <article class="card">
          <h3>${t.tittel || ""}</h3>
          <p>${t.beskrivelse || ""}</p>
          ${t.pris ? `<p class="pris">${t.pris}</p>` : ""}
        </article>`).join("");
    }

    const hours = $("#apningstider");
    if (hours && Array.isArray(D.apningstider)) {
      hours.innerHTML = D.apningstider.map((d) => `<li><span>${d.dag}</span><strong>${d.tid}</strong></li>`).join("");
    }

    const social = $("#social");
    if (social) {
      const links = [];
      if (info.instagram) links.push(`<a href="${info.instagram}" target="_blank" rel="noopener">Instagram</a>`);
      if (info.facebook) links.push(`<a href="${info.facebook}" target="_blank" rel="noopener">Facebook</a>`);
      social.innerHTML = links.join("");
    }

    const kart = $("#kart");
    if (kart) kart.src = "https://www.google.com/maps?q=" + encodeURIComponent(adresse || "Norge") + "&output=embed";

    const brand = $(".nav__brand");
    if (brand && info.logo) brand.innerHTML = `<img src="${info.logo}" alt="${info.navn || "Logo"}" class="nav__logo">`;
    const omMedia = $("#omMedia");
    if (omMedia && info.bilde) { omMedia.innerHTML = `<img src="${info.bilde}" alt="${info.navn || "Bilde"}">`; omMedia.removeAttribute("aria-hidden"); }
  }

  const toggle = $("#navToggle"), navLinks = $("#navLinks");
  if (toggle && navLinks) {
    const setOpen = (o) => { navLinks.classList.toggle("open", o); toggle.setAttribute("aria-expanded", String(o)); };
    toggle.addEventListener("click", () => setOpen(!navLinks.classList.contains("open")));
    $$("a", navLinks).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }
})();
