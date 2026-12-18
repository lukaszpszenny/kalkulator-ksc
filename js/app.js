import {
  PYTANIA,
  STAN_PRAWNY,
  kolejnosc,
  pierwszeBrakujace,
  podpowiedzEtatow,
  rozstrzygnij,
  parsujEtaty,
} from "./logic.js";
import {
  CHECKLISTA,
  PIERWSZE_KROKI,
  RODZAJE_WIELU,
  cenaDlaLiczby,
  coToZnaczy,
  isoZDaty,
  najblizszeObowiazki,
  ocenGotowosc,
  osCzasu,
  podsumujGmine,
  raportDlaKierownika,
  rekomendujObsluge,
  sprawdzPozycjeGminy,
  tekstOdliczania,
} from "./oferta.js";

const root = document.querySelector("#kalkulator-app");

const stan = {
  tryb: "jedna",
  odp: {},
  indeks: 0,
  faza: "pytanie",
  blad: "",
  wynik: null,
  ruszono: false,
  checklista: {},
  jednostki: [],
  bladGminy: "",
  szkicGminy: null,
  zdarzenieWyniku: false,
};

function e(tag, attrs, ...kids) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value == null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "hidden") node.hidden = Boolean(value);
    else node.setAttribute(key, value === true ? "" : String(value));
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

function rokBiezacy() {
  return new Date().getFullYear();
}

function odliczanie() {
  return tekstOdliczania(isoZDaty(new Date()));
}

function render() {
  const pokazujeWynik =
    (stan.tryb === "jedna" && stan.faza === "wynik") ||
    (stan.tryb === "gmina" && stan.jednostki.length > 0);
  document.body.classList.toggle("wynik-aktywny", pokazujeWynik);
  if (!pokazujeWynik) stan.zdarzenieWyniku = false;
  else if (!stan.zdarzenieWyniku) {
    stan.zdarzenieWyniku = true;
    if (typeof window.liczZdarzenie === "function") {
      window.liczZdarzenie("klik-sprawdz-status", "Wynik kalkulatora");
    }
  }
  root.replaceChildren(widokTrybu());
  if (stan.tryb === "gmina") podepnijGmine(root);
  if (!stan.ruszono) return;
  const cel =
    root.querySelector("[role='alert']") ||
    root.querySelector("#wynik-gminy h2") ||
    root.querySelector("h2");
  if (!cel) return;
  cel.tabIndex = -1;
  cel.focus();
}

function widokTrybu() {
  return e(
    "div",
    null,
    przelacznik(),
    stan.tryb === "gmina" ? widokGminy() : stan.faza === "wynik" ? widokWyniku(stan.wynik) : widokPytania(),
  );
}

function przelacznik() {
  return e(
    "div",
    { class: "tryby no-print", role: "tablist", "aria-label": "Zakres kalkulatora" },
    przyciskTrybu("jedna", "Jedna jednostka"),
    przyciskTrybu("gmina", "Wiele jednostek w gminie"),
  );
}

function przyciskTrybu(tryb, etykieta) {
  const wybrany = stan.tryb === tryb;
  const przycisk = e(
    "button",
    {
      type: "button",
      class: wybrany ? "glowny" : "drugi",
      role: "tab",
      id: `tab-${tryb}`,
      "aria-selected": wybrany ? "true" : "false",
      "aria-controls": "panel-kalkulatora",
    },
    etykieta,
  );
  przycisk.addEventListener("click", () => {
    if (stan.tryb === tryb) return;
    stan.tryb = tryb;
    stan.blad = "";
    stan.bladGminy = "";
    stan.ruszono = true;
    render();
  });
  return przycisk;
}

function widokPytania() {
  const ids = kolejnosc(stan.odp);
  const id = ids[Math.min(stan.indeks, ids.length - 1)];
  const meta = PYTANIA[id];
  const podpowiedz = id === "etaty" ? podpowiedzEtatow(rokBiezacy()) : meta.podpowiedz;

  const formularz = e(
    "form",
    { class: "karta wejscie", id: "panel-kalkulatora", novalidate: true },
    okruszki(ids),
    pasekPostepu(ids),
    e("h2", { id: "pytanie-tytul" }, meta.tytul),
    podpowiedz ? e("p", { class: "podpowiedz" }, podpowiedz) : null,
    pole(id, meta),
    stan.blad ? e("p", { class: "blad", id: "blad", role: "alert" }, stan.blad) : null,
    e(
      "div",
      { class: "akcje" },
      stan.indeks > 0
        ? e("button", { type: "button", class: "drugi", id: "wstecz" }, "Wstecz")
        : null,
      e("button", { type: "submit", class: "glowny" }, id === "wykaz" ? "Pokaż wynik" : "Dalej"),
    ),
  );

  formularz.addEventListener("submit", (ev) => {
    ev.preventDefault();
    dalej(id);
  });
  formularz.querySelector("#wstecz")?.addEventListener("click", wstecz);
  formularz.querySelectorAll(".okrusz").forEach((przycisk) => {
    przycisk.addEventListener("click", () => idzDo(Number(przycisk.dataset.indeks)));
  });
  if (id === "wykaz") {
    formularz.querySelectorAll('input[name="wykaz"]').forEach((input) => {
      input.addEventListener("change", () => {
        const poleDaty = formularz.querySelector(".pole-daty");
        if (poleDaty) poleDaty.hidden = input.value !== "tak" || !input.checked;
      });
    });
  }
  return formularz;
}

function pasekPostepu(ids) {
  const razem = Math.max(ids.length, 1);
  const numer = Math.min(stan.indeks + 1, razem);
  const koniec = ids[ids.length - 1] === "wykaz" && numer === razem;
  const wypelnienie = e("span", { class: "postep-wypelnienie" });
  wypelnienie.style.width = `${koniec ? 100 : Math.round((numer / (razem + 1)) * 100)}%`;
  const opis = koniec ? `Pytanie ${numer} z ${razem}` : `Pytanie ${numer}`;
  return e(
    "div",
    { class: "postep-blok" },
    e("p", { class: "krok" }, opis),
    e(
      "div",
      {
        class: "postep",
        role: "progressbar",
        "aria-label": "Postęp kalkulatora",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": String(koniec ? 100 : Math.round((numer / (razem + 1)) * 100)),
        "aria-valuetext": opis,
      },
      wypelnienie,
    ),
  );
}

function okruszki(ids) {
  const wczesniejsze = ids.slice(0, stan.indeks).filter((id) => stan.odp[id] !== undefined);
  if (wczesniejsze.length === 0) return null;
  return e(
    "div",
    { class: "okruszki" },
    wczesniejsze.map((id) =>
      e(
        "button",
        { type: "button", class: "okrusz", "data-indeks": String(ids.indexOf(id)) },
        krotkaOdpowiedz(id),
      ),
    ),
  );
}

function pole(id, meta) {
  if (meta.typ === "liczba") {
    return e(
      "div",
      { class: stan.blad ? "pole niepoprawne" : "pole" },
      e("label", { class: "vh", for: "etaty" }, meta.tytul),
      e("input", {
        id: "etaty",
        name: "etaty",
        inputmode: "decimal",
        autocomplete: "off",
        value: stan.odp.etaty === undefined ? "" : String(stan.odp.etaty).replace(".", ","),
        "aria-labelledby": "pytanie-tytul",
        "aria-invalid": stan.blad ? "true" : "false",
        "aria-describedby": stan.blad ? "blad" : null,
      }),
    );
  }

  const grupa = e("div", {
    class: "opcje",
    role: "radiogroup",
    "aria-labelledby": "pytanie-tytul",
    "aria-describedby": stan.blad ? "blad" : null,
  });
  for (const opcja of meta.opcje) {
    const input = e("input", { type: "radio", name: id, value: opcja.value });
    if (zaznaczone(id, opcja.value)) input.checked = true;
    grupa.append(e("label", { class: "opcja" }, input, e("span", null, opcja.label)));
  }
  if (id !== "wykaz") return grupa;

  const data = e("input", {
    id: "wykaz-data",
    type: "date",
    value: stan.odp.wykazData || "",
    autocomplete: "off",
  });
  const takZapisane = stan.odp.wykaz === "tak";
  return e(
    "div",
    null,
    grupa,
    e(
      "div",
      { class: "pole-daty", hidden: !takZapisane },
      e("label", { for: "wykaz-data" }, "Data doręczenia wezwania do uzupełnienia danych, jeśli jest znana"),
      data,
    ),
  );
}

function zaznaczone(id, value) {
  const aktualne = stan.odp[id];
  if ((id === "ict" || id === "woda" || id === "sektor") && typeof aktualne === "boolean") {
    return aktualne ? value === "tak" : value === "nie";
  }
  if (id === "ict" && aktualne === undefined && stan.ruszono === false && stan.indeks >= 0) {
    return value === PYTANIA.ict.domyslnie;
  }
  if (id === "ict" && aktualne === undefined) return value === "tak";
  return aktualne === value;
}

function dalej(id) {
  const odczyt = odczytaj(id);
  if (!odczyt.ok) {
    stan.blad = odczyt.blad;
    stan.ruszono = true;
    render();
    return;
  }
  const nastepne = { ...stan.odp, [id]: odczyt.value };
  if (id === "wykaz") {
    if (odczyt.value === "tak" && odczyt.data) nastepne.wykazData = odczyt.data;
    else delete nastepne.wykazData;
  }
  const dozwolone = new Set(kolejnosc(nastepne));
  for (const klucz of Object.keys(nastepne)) {
    if (klucz !== "wykazData" && !dozwolone.has(klucz)) delete nastepne[klucz];
  }
  if (nastepne.wykaz !== "tak") delete nastepne.wykazData;
  stan.odp = nastepne;
  stan.blad = "";
  const ids = kolejnosc(stan.odp);
  const pozycja = ids.indexOf(id);
  if (pozycja === ids.length - 1 && !pierwszeBrakujace(stan.odp)) {
    stan.wynik = rozstrzygnij(stan.odp);
    stan.faza = "wynik";
    stan.checklista = {};
  } else {
    stan.indeks = Math.min(pozycja + 1, ids.length - 1);
    stan.faza = "pytanie";
  }
  stan.ruszono = true;
  render();
}

function odczytaj(id) {
  if (PYTANIA[id].typ === "liczba") {
    const input = root.querySelector("#etaty");
    return parsujEtaty(input ? input.value : "");
  }
  const zaznaczony = root.querySelector(`input[name="${CSS.escape(id)}"]:checked`);
  if (!zaznaczony) return { ok: false, blad: "Wybierz jedną odpowiedź." };
  if (id === "woda" || id === "sektor" || id === "ict") {
    return { ok: true, value: zaznaczony.value === "tak" };
  }
  if (id === "wykaz") {
    const data = root.querySelector("#wykaz-data")?.value || "";
    if (zaznaczony.value === "tak" && data && !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
      return { ok: false, blad: "Data wezwania jest nieprawidłowa." };
    }
    return { ok: true, value: zaznaczony.value, data: zaznaczony.value === "tak" ? data : "" };
  }
  return { ok: true, value: zaznaczony.value };
}

function wstecz() {
  stan.blad = "";
  stan.ruszono = true;
  if (stan.faza === "wynik") {
    stan.faza = "pytanie";
    stan.wynik = null;
    stan.indeks = Math.max(0, kolejnosc(stan.odp).length - 1);
  } else if (stan.indeks > 0) {
    stan.indeks -= 1;
  }
  render();
}

function idzDo(indeks) {
  stan.faza = "pytanie";
  stan.wynik = null;
  stan.indeks = indeks;
  stan.blad = "";
  stan.ruszono = true;
  render();
}

function odNowa() {
  stan.odp = {};
  stan.indeks = 0;
  stan.faza = "pytanie";
  stan.blad = "";
  stan.wynik = null;
  stan.checklista = {};
  stan.ruszono = true;
  render();
}

function widokWyniku(wynik) {
  const znaczenie = coToZnaczy(wynik);
  const najblizsze = najblizszeObowiazki(wynik);
  const pelnaGotowosc = wynik.zakres ? ocenGotowosc(stan.checklista) : null;
  const gotowosc = pelnaGotowosc
    ? {
        ...pelnaGotowosc,
        braki: pelnaGotowosc.braki.filter((brak) => stan.checklista[String(brak.nr)] !== undefined),
      }
    : null;
  const raport = raportDlaKierownika(wynik, gotowosc, odliczanie());
  const arkusz = e(
    "article",
    { class: `arkusz wejscie status-${wynik.klasa}`, id: "wynik" },
    e("div", { class: "poza-raportem", id: "panel-kalkulatora" },
      e(
        "header",
        { class: "wynik-naglowek" },
        e("p", { class: "kicker" }, "Wynik kalkulatora statusu KSC"),
        e("p", { class: `odznaka odznaka-${wynik.klasa}` }, wynik.etykieta),
        e("h2", null, wynik.etykieta),
        e("p", { class: "zdanie" }, wynik.zdanie),
      ),
      blokOferty(mailtoOferta(wynik)),
      e("h3", null, "Co to znaczy"),
      e("p", null, znaczenie.akapit),
      e("p", null, e("strong", null, "Przepisy: "), znaczenie.artykuly),
      e("p", null, e("strong", null, "Podstawa tego wyniku: "), wynik.podstawa),
      wynik.uwagi.length
        ? e("ul", { class: "uwagi" }, wynik.uwagi.map((uwaga) => e("li", null, uwaga)))
        : null,
      wynik.komunikaty.length
        ? e("div", { class: "komunikaty" }, wynik.komunikaty.map((tekst) => e("p", null, tekst)))
        : null,
      najblizsze.length
        ? e(
            "section",
            null,
            e("h3", null, "Pięć najbliższych obowiązków"),
            e(
              "ol",
              { class: "obowiazki" },
              najblizsze.map((pozycja) =>
                e("li", null, e("h4", null, pozycja.tytul), e("p", null, pozycja.opis)),
              ),
            ),
          )
        : null,
      widokKrokow(wynik),
      widokOsi(wynik.status),
      widokChecklista(wynik),
      e(
        "section",
        { class: "zacheta no-print" },
        e("h3", null, "Generator dokumentów SZBI — wkrótce"),
        e(
          "p",
          null,
          "Braki z checklisty są listą dokumentów do uzupełnienia. Generator złoży je z danych jednostki: polityki, rejestry, procedurę incydentów i ewidencję szkolenia. Planowana cena licencji jednorazowej: 1 490–1 990 zł netto / 1 832,70–2 447,70 zł brutto za jednostkę. VAT 23%.",
        ),
        e(
          "p",
          null,
          e("a", { class: "glowny", href: "./demo/" }, "Wypróbuj demo generatora SZBI"),
          " ",
          e("a", { href: "#generator" }, "Zobacz, co będzie w generatorze"),
        ),
      ),
      e("h3", null, "Odpowiedzi"),
      e(
        "dl",
        { class: "odpowiedzi" },
        wynik.odpowiedzi.flatMap((pozycja) => [
          e("dt", null, pozycja.pytanie),
          e("dd", null, pozycja.odpowiedz),
        ]),
      ),
      e("h3", null, "Obowiązki i terminy"),
      wynik.obowiazkiWstepne
        ? e(
            "p",
            { class: "wstepne" },
            "Lista poniżej jest wstępna. Obowiązuje, jeżeli potwierdzi się status podmiotu ważnego publicznego. Analiza załączników może zmienić status.",
          )
        : null,
      e(
        "ol",
        { class: "obowiazki" },
        wynik.obowiazki.map((pozycja) =>
          e(
            "li",
            null,
            e("h4", null, pozycja.tytul),
            e("p", null, pozycja.opis),
            e("p", null, e("strong", null, "Termin: "), pozycja.termin),
            e("p", { class: "podstawa-pozycji" }, e("strong", null, "Podstawa: "), pozycja.podstawa),
          ),
        ),
      ),
      e("p", { class: "stan" }, `Stan prawny: ${wynik.stanPrawny} ${wynik.stanPrawnyOpis}`),
      e("p", { class: "zastrzezenie" }, wynik.zastrzezenie),
      e(
        "p",
        { class: "metadane" },
        `Wynik przygotowany w tej przeglądarce ${dzisiaj()} Odpowiedzi nie zostały zapisane ani wysłane.`,
      ),
    ),
    widokRaportu(raport, wynik),
    e(
      "div",
      { class: "akcje no-print" },
      e("button", { type: "button", class: "glowny", id: "drukuj" }, "Drukuj lub zapisz jako PDF"),
      e("button", { type: "button", class: "drugi", id: "raport-druk" }, "Raport dla kierownika (PDF)"),
      e("button", { type: "button", class: "drugi", id: "popraw" }, "Popraw odpowiedzi"),
      e("button", { type: "button", class: "drugi", id: "od-nowa" }, "Oceń inną jednostkę"),
    ),
    e(
      "p",
      { class: "podpowiedz no-print" },
      "W oknie drukowania wybierz zapis do PDF. Pełny wydruk ma wynik, obowiązki i zastrzeżenie. Raport dla kierownika jest jedną stroną: status, luki, harmonogram, cena i ryzyko.",
    ),
  );
  arkusz.querySelector("#drukuj").addEventListener("click", () => window.print());
  arkusz.querySelector("#raport-druk").addEventListener("click", () => drukujRaport());
  arkusz.querySelector("#popraw").addEventListener("click", wstecz);
  arkusz.querySelector("#od-nowa").addEventListener("click", odNowa);
  podepnijCheckliste(arkusz, wynik);
  return arkusz;
}

function widokKrokow(wynik) {
  if (!wynik.zakres && wynik.status !== "ANALIZA") return null;
  return e(
    "section",
    null,
    e("h3", null, "Od czego zacząć"),
    e(
      "p",
      null,
      "Bez paniki, ale zacznij teraz. Trzy pierwsze kroki nie wymagają budżetu, tylko czasu i decyzji kierownika. Wdrożenie SZBI nie musi od razu oznaczać zakupu specjalistycznego oprogramowania.",
    ),
    e(
      "ol",
      { class: "kroki-start" },
      PIERWSZE_KROKI.map((krok) => e("li", null, e("strong", null, `${krok.tytul}. `), krok.opis)),
    ),
  );
}

function widokOsi(status) {
  const kroki = osCzasu(status);
  if (kroki.length === 0) return null;
  const licznik = odliczanie();
  return e(
    "section",
    null,
    e("h3", null, "Oś czasu do 3 kwietnia 2027 r."),
    licznik ? e("p", { class: "licznik" }, licznik.tekst) : null,
    e(
      "ol",
      { class: "os" },
      kroki.map((krok) =>
        e(
          "li",
          null,
          e("span", { class: "kiedy" }, krok.kiedy),
          e("div", null, e("h4", null, krok.tytul), e("p", null, krok.opis)),
        ),
      ),
    ),
  );
}

function widokChecklista(wynik) {
  if (!wynik.zakres) return null;
  const grupy = [];
  for (const pozycja of CHECKLISTA) {
    const ostatnia = grupy[grupy.length - 1];
    if (!ostatnia || ostatnia.nazwa !== pozycja.grupa) grupy.push({ nazwa: pozycja.grupa, punkty: [pozycja] });
    else ostatnia.punkty.push(pozycja);
  }
  return e(
    "section",
    { class: "checklista", id: "checklista" },
    e("h3", null, "Checklista 18 wymogów załącznika nr 4"),
    wynik.zakres.szbi === "art8"
      ? e(
          "p",
          { class: "wstepne" },
          "To lista załącznika nr 4 dla podmiotu ważnego publicznego. Podmiot kluczowy wdraża szerszy SZBI z art. 8 ust. 1. Załącznik nr 4 jej nie zastępuje. Poniżej jest tylko lista kontrolna na start.",
        )
      : e(
          "p",
          null,
          "Część I załącznika nr 4 ma 18 wymogów. Punkty są pogrupowane dla czytelności, numery są numerami ustawy. Zaznaczenie zostaje w tej przeglądarce do odświeżenia strony i nie jest wysyłane.",
        ),
    e("div", { id: "gotowosc-podsumowanie", "aria-live": "polite" }, tekstGotowosci(ocenGotowosc(stan.checklista))),
    grupy.map((grupa) =>
      e(
        "fieldset",
        null,
        e("legend", null, grupa.nazwa),
        grupa.punkty.map((pozycja) => wierszChecklisty(pozycja)),
      ),
    ),
    e("div", { id: "gotowosc-braki" }, listaBrakow(ocenGotowosc(stan.checklista))),
  );
}

function wierszChecklisty(pozycja) {
  const nazwa = `wymog-${pozycja.nr}`;
  const aktualna = stan.checklista[String(pozycja.nr)];
  const opcje = [
    ["tak", "Tak"],
    ["czesciowo", "Częściowo"],
    ["nie", "Nie"],
  ];
  return e(
    "div",
    { class: "wymog" },
    e("p", { id: `wymog-tytul-${pozycja.nr}` }, e("strong", null, `${pozycja.nr}. `), pozycja.pytanie),
    pozycja.dopisek ? e("p", { class: "podpowiedz" }, pozycja.dopisek) : null,
    e(
      "div",
      { class: "wybor", role: "radiogroup", "aria-labelledby": `wymog-tytul-${pozycja.nr}` },
      opcje.map(([value, etykieta]) => {
        const input = e("input", { type: "radio", name: nazwa, value });
        if (aktualna === value) input.checked = true;
        return e("label", null, input, e("span", null, etykieta));
      }),
    ),
  );
}

function podepnijCheckliste(arkusz, wynik) {
  if (!wynik.zakres) return;
  arkusz.querySelectorAll(".checklista input").forEach((input) => {
    input.addEventListener("change", () => {
      const nr = input.name.replace("wymog-", "");
      stan.checklista[nr] = input.value;
      const gotowosc = ocenGotowosc(stan.checklista);
      const jawne = gotowosc.braki.filter((brak) => stan.checklista[String(brak.nr)] !== undefined);
      const podsumowanie = arkusz.querySelector("#gotowosc-podsumowanie");
      const braki = arkusz.querySelector("#gotowosc-braki");
      if (podsumowanie) podsumowanie.replaceChildren(tekstGotowosci(gotowosc));
      if (braki) braki.replaceChildren(listaBrakow(gotowosc));
      const raportLuki = arkusz.querySelector("#raport-luki");
      const raportProcent = arkusz.querySelector("#raport-procent");
      if (raportProcent) {
        raportProcent.textContent =
          gotowosc.uzupelnione === 0
            ? "Checklista nie jest jeszcze wypełniona. Puste punkty liczą się jako brak."
            : `Gotowość według checklisty: ${gotowosc.procent}%.`;
      }
      if (raportLuki) {
        raportLuki.replaceChildren(
          jawne.length
            ? e("ul", null, jawne.slice(0, 8).map((brak) => e("li", null, `${brak.nr}. ${brak.pytanie}`)))
            : e("p", null, "Zaznacz „nie” albo „częściowo”, żeby zobaczyć luki."),
        );
      }
    });
  });
}

function tekstGotowosci(gotowosc) {
  return e(
    "p",
    { class: "licznik" },
    `Gotowość: ${gotowosc.procent}%. Uzupełniono ${gotowosc.uzupelnione} z 18. Puste punkty liczą się jako brak.`,
  );
}

function listaBrakow(gotowosc) {
  const widoczne = gotowosc.braki.filter((brak) => stan.checklista[String(brak.nr)] !== undefined);
  if (widoczne.length === 0) {
    return e("p", { class: "podpowiedz" }, "Braki pojawią się tu po zaznaczeniu „nie” albo „częściowo”.");
  }
  return e(
    "div",
    null,
    e("h4", null, "Braki i dokumenty w generatorze"),
    e(
      "ul",
      { class: "braki" },
      widoczne.map((brak) =>
        e(
          "li",
          null,
          `${brak.nr}. ${brak.pytanie} `,
          e("a", { href: `#${brak.dokumentId}` }, `To dokument w generatorze: ${brak.dokumentNazwa}.`),
        ),
      ),
    ),
  );
}

function widokRaportu(raport, wynik) {
  return e(
    "section",
    { class: "raport-kierownika", id: "raport-kierownika" },
    e("p", { class: "kicker" }, "Raport dla kierownika"),
    e("h2", null, raport.etykieta),
    e("p", null, raport.zdanie),
    e("p", null, e("strong", null, "Podstawa: "), raport.podstawa),
    raport.odliczanie ? e("p", null, raport.odliczanie) : null,
    e("h3", null, "Luki"),
    e(
      "p",
      { id: "raport-procent" },
      raport.gotowosc === null
        ? "Checklista załącznika nr 4 nie dotyczy tego wyniku."
        : "Checklista nie jest jeszcze wypełniona. Puste punkty liczą się jako brak.",
    ),
    e(
      "div",
      { id: "raport-luki" },
      raport.luki.length
        ? e("ul", null, raport.luki.slice(0, 8).map((luka) => e("li", null, luka)))
        : e("p", null, wynik.zakres ? "Zaznacz checklistę, żeby zobaczyć luki." : "Najpierw ustal status."),
    ),
    raport.harmonogram.length
      ? e(
          "div",
          null,
          e("h3", null, "Najbliższy harmonogram"),
          e(
            "ul",
            null,
            raport.harmonogram.map((krok) => e("li", null, `${krok.kiedy}: ${krok.tytul}.`)),
          ),
        )
      : null,
    e("h3", null, "Szacunek"),
    e("p", null, raport.cena),
    e("h3", null, "Ryzyko prawne"),
    e("p", null, raport.ryzyko),
    e("p", { class: "zastrzezenie" }, `To nie jest porada prawna. Stan prawny: ${STAN_PRAWNY} Generator dokumentów nie zastępuje audytu podmiotu kluczowego.`),
  );
}

function drukujRaport() {
  document.body.classList.add("druk-raportu");
  const po = () => {
    document.body.classList.remove("druk-raportu");
    window.removeEventListener("afterprint", po);
  };
  window.addEventListener("afterprint", po);
  window.print();
}

function widokGminy() {
  const podsumowanie = podsumujGmine(stan.jednostki);
  const cena = cenaDlaLiczby(podsumowanie.ileSzbi);
  const licznik = odliczanie();
  return e(
    "div",
    { id: "panel-kalkulatora" },
      e(
        "form",
        { class: "karta no-print", id: "formularz-gminy", novalidate: true },
      e("h2", null, "Jednostki w jednej gminie"),
      e(
        "p",
        { class: "podpowiedz" },
        "Każda jednostka jest osobnym podmiotem i dostaje własne zawiadomienie o wpisie z urzędu. Zespół szkół dodaj raz. Liczba etatów na 1 stycznia zmienia status tylko w urzędzie gminy. Odpowiedzi zostają w tej przeglądarce i nie są wysyłane.",
      ),
      poleTekst("nazwa-gminy", "Nazwa jednostki", "Na przykład Szkoła Podstawowa w Bielinach"),
      poleSelect("rodzaj-gminy", "Rodzaj", RODZAJE_WIELU),
      e(
        "div",
        { class: "pole", id: "pole-etaty-gminy" },
        e("label", { for: "etaty-gminy" }, "Etaty na umowę o pracę, pełny wymiar, stan na 1 stycznia"),
        e("input", { id: "etaty-gminy", inputmode: "decimal", autocomplete: "off" }),
        e("p", { class: "podpowiedz", id: "podpowiedz-etaty" }, "Przy urzędzie próg podmiotu kluczowego to co najmniej 50. Przy pozostałych jednostkach etaty są informacją, nie kryterium."),
      ),
      poleTakNie("woda-gminy", "Czy w strukturze urzędu działa komórka dostarczająca wodę?", true),
      poleTakNie("sektor-gminy", "Czy jednostka świadczy wodę pitną, odprowadza ścieki, odbiera odpady albo dostarcza ciepło?", true),
      poleTakNie("ict-gminy", "Czy jednostka realizuje zadanie publiczne w systemach informacyjnych?", true, "tak"),
      stan.bladGminy ? e("p", { class: "blad", id: "blad-gminy", role: "alert" }, stan.bladGminy) : null,
      e("div", { class: "akcje" }, e("button", { type: "submit", class: "glowny" }, "Dodaj jednostkę")),
    ),
    podsumowanie.wiersze.length
      ? e(
          "article",
          { class: "arkusz", id: "wynik-gminy" },
          e("h2", null, "Podsumowanie gminy"),
          licznik ? e("p", { class: "licznik" }, licznik.tekst) : null,
          e(
            "ul",
            { class: "fakty" },
            fakt("SZBI", String(podsumowanie.ileSzbi), "jednostki kluczowe albo ważne"),
            fakt("Osoby kontaktowe", String(podsumowanie.liczbaKontaktowych), "dwie przy kluczowej, jedna przy ważnej"),
            fakt("Szkolenia kierowników", String(podsumowanie.liczbaSzkolen), "raz w roku na każdą objętą jednostkę, art. 8e"),
          ),
          e(
            "p",
            null,
            `Kluczowe: ${podsumowanie.liczbaKluczowych}. Ważne: ${podsumowanie.liczbaWaznych}. Do indywidualnej analizy: ${podsumowanie.liczbaAnaliz}. Poza zakresem: ${podsumowanie.liczbaPoza}. Jednostek z analizy i spoza zakresu nie wliczam do SZBI.`,
          ),
          cena
            ? e(
                "p",
                null,
                `Planowana cena licencji jednorazowej dla tego zestawu (${cena.zakres}): ${cena.cena}.`,
              )
            : null,
          e(
            "div",
            { class: "tabela-ramka" },
            e(
              "table",
              null,
              e(
                "thead",
                null,
                e(
                  "tr",
                  null,
                  e("th", null, "Jednostka"),
                  e("th", null, "Status"),
                  e("th", null, "Podstawa"),
                  e("th", null, "Kontakty"),
                  e("th", null, "Szkolenie"),
                  e("th", null, "SZBI"),
                  e("th", { class: "no-print" }, "Akcja"),
                ),
              ),
              e(
                "tbody",
                null,
                podsumowanie.wiersze.map((wiersz) =>
                  e(
                    "tr",
                    null,
                    e("td", null, e("strong", null, wiersz.nazwa), e("div", { class: "podpowiedz" }, wiersz.rodzajEtykieta), wiersz.uwagi.length ? e("div", null, wiersz.uwagi.join(" ")) : null),
                    e("td", null, wiersz.etykieta),
                    e("td", null, wiersz.podstawa),
                    e("td", null, String(wiersz.osobyKontaktowe)),
                    e("td", null, wiersz.szkolenieKierownika ? "tak" : "nie"),
                    e("td", null, wiersz.szbi ? "tak" : "nie"),
                    e(
                      "td",
                      { class: "no-print" },
                      e("button", { type: "button", class: "drugi", "data-usun": String(wiersz.indeks) }, "Usuń"),
                    ),
                  ),
                ),
              ),
            ),
          ),
          e(
            "p",
            { class: "zastrzezenie" },
            `To nie jest porada prawna. Stan prawny: ${STAN_PRAWNY} Każda jednostka uzupełnia dane w Wykazie po własnym wezwaniu (art. 7b ust. 2).`,
          ),
            blokOferty(mailtoGminy(podsumowanie, cena)),
            e(
              "div",
              { class: "akcje no-print" },
              e("button", { type: "button", class: "drugi", id: "drukuj-gmine" }, "Drukuj zestawienie"),
              e("a", { class: "przycisk", href: "#generator" }, "Generator dla gminy — wkrótce"),
            ),
        )
      : e(
          "p",
          { class: "podpowiedz" },
          "Dodaj urząd, OPS, szkoły, przedszkole, bibliotekę i spółkę. Podsumowanie policzy, ile SZBI, ile osób kontaktowych i ile szkoleń kierowników.",
        ),
  );
}

function mailtoOferta(wynik) {
  const temat = `Zapytanie o ofertę SZBI — ${wynik.etykieta}`;
  const tresc = [
    "Dzień dobry,",
    "",
    "Proszę o ofertę licencji na dokumenty SZBI dla mojej jednostki.",
    "",
    `Wynik kalkulatora: ${wynik.etykieta}.`,
    wynik.zdanie,
    `Podstawa: ${wynik.podstawa}`,
    "",
    "Kalkulator: https://lukaszpszenny.github.io/kalkulator-ksc/",
  ].join("\n");
  return `mailto:lukasz.pszenny@gmail.com?subject=${encodeURIComponent(temat)}&body=${encodeURIComponent(tresc)}`;
}

function mailtoGminy(podsumowanie, cena) {
  const temat = "Zapytanie o ofertę SZBI — kilka jednostek";
  const linie = podsumowanie.wiersze.slice(0, 12).map((wiersz) => `- ${wiersz.nazwa}: ${wiersz.etykieta}`);
  const tresc = [
    "Dzień dobry,",
    "",
    "Proszę o ofertę licencji na dokumenty SZBI dla jednostek z zestawienia kalkulatora.",
    "",
    ...linie,
    cena ? `Planowana cena dla tego zestawu (${cena.zakres}): ${cena.cena}.` : "",
    "",
    "Kalkulator: https://lukaszpszenny.github.io/kalkulator-ksc/",
  ]
    .filter((linia) => linia !== "")
    .join("\n");
  return `mailto:lukasz.pszenny@gmail.com?subject=${encodeURIComponent(temat)}&body=${encodeURIComponent(tresc)}`;
}

function blokOferty(href) {
  return e(
    "section",
    { class: "cta-wynik no-print" },
    e("h3", null, "Oferta dla tej jednostki"),
    e(
      "p",
      null,
      "Wiadomość otworzy się w programie pocztowym i będzie zawierała wynik kalkulatora. Nic nie jest wysyłane samo.",
    ),
    e(
      "div",
      { class: "akcje" },
      e("a", { class: "glowny", href: "./demo/" }, "Wypróbuj demo generatora SZBI"),
      e("a", { class: "glowny", href }, "Zapytaj o ofertę dla mojej jednostki"),
      e("a", { class: "drugi", href: "probka-polityki/" }, "Zobacz przykładowy dokument"),
    ),
  );
}

function fakt(tytul, liczba, opis) {
  return e("li", null, e("strong", null, liczba), e("span", null, `${tytul}. ${opis}`));
}

function poleTekst(id, etykieta, placeholder) {
  return e(
    "div",
    { class: "pole" },
    e("label", { for: id }, etykieta),
    e("input", { id, autocomplete: "off", placeholder }),
  );
}

function poleSelect(id, etykieta, opcje) {
  const select = e("select", { id });
  select.append(e("option", { value: "" }, "Wybierz"));
  for (const opcja of opcje) select.append(e("option", { value: opcja.value }, opcja.label));
  return e("div", { class: "pole" }, e("label", { for: id }, etykieta), select);
}

function poleTakNie(id, etykieta, ukryte, domyslnie) {
  return e(
    "fieldset",
    { class: "pole-taknie", id: `blok-${id}`, hidden: ukryte },
    e("legend", null, etykieta),
    ["tak", "nie"].map((value) => {
      const input = e("input", { type: "radio", name: id, value });
      if (domyslnie === value) input.checked = true;
      return e("label", { class: "opcja" }, input, e("span", null, value === "tak" ? "Tak" : "Nie"));
    }),
  );
}

function podepnijGmine(wezel) {
  const formularz = wezel.querySelector("#formularz-gminy");
  if (!formularz) return;
  const rodzaj = formularz.querySelector("#rodzaj-gminy");
  const etaty = formularz.querySelector("#etaty-gminy");
  const szkic = stan.szkicGminy;
  if (szkic) {
    formularz.querySelector("#nazwa-gminy").value = szkic.nazwa || "";
    rodzaj.value = szkic.rodzaj || "";
    etaty.value = szkic.etaty ?? "";
    zaznaczRadio(formularz, "woda-gminy", szkic.woda);
    zaznaczRadio(formularz, "sektor-gminy", szkic.sektor);
    zaznaczRadio(formularz, "ict-gminy", szkic.ict);
  }
  const odswiez = () => {
    const value = rodzaj.value;
    const liczba = parsujEtaty(etaty.value);
    const urzad = value === "urzad_gminy";
    const ponizej = urzad && liczba.ok && liczba.value < 50;
    formularz.querySelector("#blok-woda-gminy").hidden = !ponizej;
    formularz.querySelector("#blok-sektor-gminy").hidden = !value || urzad;
    formularz.querySelector("#blok-ict-gminy").hidden = !value || urzad;
    formularz.querySelector("#pole-etaty-gminy").hidden = !value;
  };
  rodzaj.addEventListener("change", odswiez);
  etaty.addEventListener("input", odswiez);
  odswiez();
  formularz.addEventListener("submit", (ev) => {
    ev.preventDefault();
    if (stan.jednostki.length >= 40) {
      stan.bladGminy = "Lista ma 40 jednostek. Usuń wiersz, zanim dodasz kolejny.";
      stan.ruszono = true;
      render();
      return;
    }
    const surowe = {
      nazwa: formularz.querySelector("#nazwa-gminy").value,
      rodzaj: rodzaj.value,
      etaty: etaty.value,
      woda: odczytajTakNie(formularz, "woda-gminy"),
      sektor: odczytajTakNie(formularz, "sektor-gminy"),
      ict: odczytajTakNie(formularz, "ict-gminy"),
    };
    stan.szkicGminy = surowe;
    const wynik = sprawdzPozycjeGminy(surowe);
    if (!wynik.ok) {
      stan.bladGminy = wynik.blad;
      stan.ruszono = true;
      render();
      return;
    }
    stan.jednostki = [...stan.jednostki, wynik.value];
    stan.bladGminy = "";
    stan.szkicGminy = null;
    stan.ruszono = true;
    render();
  });
  wezel.querySelectorAll("[data-usun]").forEach((przycisk) => {
    przycisk.addEventListener("click", () => {
      const indeks = Number(przycisk.dataset.usun);
      stan.jednostki = stan.jednostki.filter((_, i) => i !== indeks);
      stan.ruszono = true;
      render();
    });
  });
  wezel.querySelector("#drukuj-gmine")?.addEventListener("click", () => window.print());
}

function zaznaczRadio(formularz, name, value) {
  if (value !== true && value !== false) return;
  const input = formularz.querySelector(`input[name="${name}"][value="${value ? "tak" : "nie"}"]`);
  if (input) input.checked = true;
}

function odczytajTakNie(formularz, name) {
  const blok = formularz.querySelector(`#blok-${name}`);
  if (!blok || blok.hidden) return undefined;
  const zaznaczony = formularz.querySelector(`input[name="${name}"]:checked`);
  if (!zaznaczony) return undefined;
  return zaznaczony.value === "tak";
}

function krotkaOdpowiedz(id) {
  const value = stan.odp[id];
  if (id === "etaty") return `${String(value).replace(".", ",")} etatów`;
  if (typeof value === "boolean") {
    const pytanie = id === "woda" ? "woda" : id === "sektor" ? "usługi komunalne" : "systemy IT";
    return `${pytanie}: ${value ? "tak" : "nie"}`;
  }
  const opcja = PYTANIA[id].opcje.find((item) => item.value === value);
  return opcja ? opcja.label : String(value);
}

function dzisiaj() {
  const tekst = new Intl.DateTimeFormat("pl-PL", { dateStyle: "long" }).format(new Date());
  return tekst.endsWith("r.") ? tekst : `${tekst} r.`;
}

function uzupelnijOdliczanie() {
  const el = document.querySelector("#odliczanie");
  const tekst = odliczanie();
  if (el && tekst) el.textContent = tekst.tekst;
}

function uruchomObsluge() {
  const pojemnik = document.querySelector("#obsluga-app");
  if (!pojemnik) return;
  const stanObslugi = { wspolna: "", porozumienie: "", samodzielnie: "" };
  const pytania = [
    ["wspolna", "Czy w gminie jest jednostka, która może prowadzić obsługę cyberbezpieczeństwa dla innych, na przykład urząd albo centrum usług wspólnych?"],
    ["porozumienie", "Czy jest już porozumienie albo wspólna obsługa obowiązujące 3 kwietnia 2026 r.?"],
    ["samodzielnie", "Czy kierownicy chcą, żeby każda jednostka prowadziła SZBI samodzielnie?"],
  ];
  const formularz = e(
    "form",
    { class: "karta", novalidate: true },
    pytania.map(([id, tytul]) =>
      e(
        "fieldset",
        null,
        e("legend", null, tytul),
        ["tak", "nie", "nie_wiem"].map((value) => {
          const etykieta = value === "tak" ? "Tak" : value === "nie" ? "Nie" : "Nie wiem";
          return e(
            "label",
            { class: "opcja" },
            e("input", { type: "radio", name: id, value }),
            e("span", null, etykieta),
          );
        }),
      ),
    ),
    e("div", { id: "obsluga-wynik" }),
  );
  pojemnik.append(formularz);
  const rysujWynik = () => {
    const komplet = pytania.every(([id]) => stanObslugi[id]);
    const wynik = komplet ? rekomendujObsluge(stanObslugi) : null;
    formularz.querySelector("#obsluga-wynik").replaceChildren(
      wynik
        ? e(
            "div",
            { class: "komunikaty", role: "status" },
            e("h3", null, wynik.tytul),
            e("p", null, wynik.opis),
            e("p", null, wynik.przypomnienie),
            wynik.porozumienie ? e("p", null, wynik.porozumienie) : null,
          )
        : e(
            "p",
            { class: "podpowiedz" },
            "Zaznacz trzy odpowiedzi. Rekomendacja liczy się w tej przeglądarce i nie jest wysyłana.",
          ),
    );
  };
  formularz.addEventListener("change", (ev) => {
    const input = ev.target;
    if (!(input instanceof HTMLInputElement) || !input.name) return;
    stanObslugi[input.name] = input.value;
    rysujWynik();
  });
  rysujWynik();
}

if (location.hash === "#wiele") stan.tryb = "gmina";
window.addEventListener("hashchange", () => {
  if (location.hash === "#wiele" && stan.tryb !== "gmina") {
    stan.tryb = "gmina";
    stan.ruszono = false;
    render();
  }
});

if (root) {
  render();
  uzupelnijOdliczanie();
  uruchomObsluge();
}
