function liczZdarzenie(path, title) {
  window.goatcounter &&
    typeof window.goatcounter.count === "function" &&
    window.goatcounter.count({ path, title, event: true });
}

window.liczZdarzenie = liczZdarzenie;

document.addEventListener(
  "click",
  (zdarzenie) => {
    const cel = zdarzenie.target instanceof Element ? zdarzenie.target : null;
    const link = cel && cel.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    const tekst = link.textContent.replace(/\s+/g, " ").trim();
    if (tekst === "Wypróbuj demo generatora SZBI") {
      liczZdarzenie("klik-demo-generatora", "Wypróbuj demo generatora SZBI");
    }
    if (href.includes("probka-polityki")) {
      liczZdarzenie("klik-probka-polityki", "Próbka polityki bezpieczeństwa");
    }
    if (tekst === "Zapytaj o ofertę dla mojej jednostki") {
      liczZdarzenie("klik-zapytaj-o-oferte", "Zapytaj o ofertę dla mojej jednostki");
      return;
    }
    if (/^mailto:lukasz\.pszenny@gmail\.com/i.test(href)) {
      liczZdarzenie("klik-email-kontakt", "Kontakt e-mail");
    }
  },
  true,
);
