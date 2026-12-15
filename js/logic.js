/**
 * Reguła statusu KSC po nowelizacji z 23.01.2026 (Dz.U. 2026 poz. 252).
 *
 * `ocen` jest przeniesieniem funkcji decyzyjnej ze specyfikacji (sekcja
 * „Logika kalkulatora statusu KSC”). `kolejnosc` i `rozstrzygnij` dokładają
 * pytania warunkowe, komunikaty i listę obowiązków.
 *
 * Cytaty z bloku kodu specyfikacji są tu zapisane z polskimi znakami.
 * Rozstrzygnięcia niejednoznaczne są opisane w README.
 */

export const STAN_PRAWNY = "15 grudnia 2026 r.";

export const STAN_PRAWNY_OPIS =
  "Ustawa z 5 lipca 2018 r. o krajowym systemie cyberbezpieczeństwa w brzmieniu nadanym ustawą z 23 stycznia 2026 r. o zmianie ustawy o krajowym systemie cyberbezpieczeństwa oraz niektórych innych ustaw (Dz.U. 2026 poz. 252). Ustawę ogłoszono 2 marca 2026 r., weszła w życie 3 kwietnia 2026 r. (art. 49 ustawy nowelizującej). Uwzględniono pytania i odpowiedzi Ministerstwa Cyfryzacji na cyber.gov.pl (aktualizacje do października 2026 r., w tym pytanie 3.24) oraz komunikat z 1 grudnia 2026 r. o Wykazie dla gmin i szkół.";

export const ZASTRZEZENIE =
  "To nie jest porada prawna. Kalkulator podaje orientacyjny wynik na podstawie odpowiedzi i stanu prawnego na dzień 15 grudnia 2026 r. Nie zastępuje oceny prawnika ani zawiadomienia o wpisie do Wykazu podmiotów kluczowych i podmiotów ważnych. Przed decyzją o dokumentach SZBI potwierdź status w przepisach i w Wykazie.";

export const TEKST_KAR =
  "Kary za brak wdrożenia obowiązków (art. 73 ust. 1–4 i art. 73a–73c) można nałożyć po raz pierwszy po upływie 2 lat od wejścia nowelizacji w życie (art. 35 ustawy nowelizującej), czyli po 3 kwietnia 2028 r. Kara do 100 mln zł z art. 73 ust. 5 dotyczy tylko naruszeń powodujących bezpośrednie, poważne zagrożenie dla bezpieczeństwa państwa, życia lub zdrowia albo poważnej szkody. Nie dotyczy zwykłych braków w dokumentacji.";

export const TERMIN_KAR =
  "Po upływie 2 lat od wejścia nowelizacji w życie, czyli po 3 kwietnia 2028 r.";

export const ZRODLO_WYKAZU =
  "https://www.gov.pl/web/baza-wiedzy/wykaz-ksc-mniej-formalnosci-dla-gmin-i-szkol";

export const DATY = {
  ogloszenie: "2026-03-02",
  wejscie: "2026-04-03",
  szbi: "2027-04-03",
  audytIKary: "2028-04-03",
  wniosekSamodzielny: "2026-10-03",
  porozumieniaDo: "2028-04-03",
};

const MIESIACE = [
  "stycznia",
  "lutego",
  "marca",
  "kwietnia",
  "maja",
  "czerwca",
  "lipca",
  "sierpnia",
  "września",
  "października",
  "listopada",
  "grudnia",
];

export const PYTANIA = {
  rodzaj: {
    tytul: "Jaki to rodzaj jednostki?",
    podpowiedz:
      "Oceń konkretną jednostkę, a nie całą gminę naraz. Urząd, GOPS i szkoła są osobnymi podmiotami. Urząd marszałkowski to urząd samorządu województwa i jest podmiotem kluczowym. Inna jednostka województwa to osobny podmiot. Spółka komunalna w tym pytaniu to spółka wykonująca zadania użyteczności publicznej, na przykład wodociągi, odpady albo komunikacja. Spółka z inną działalnością z załącznika nr 1 może mieć inny status i wymaga osobnej analizy.",
    typ: "radio",
    opcje: [
      { value: "urzad_gminy", label: "Urząd gminy" },
      { value: "starostwo", label: "Starostwo powiatowe" },
      { value: "urzad_marszalkowski", label: "Urząd marszałkowski / samorząd województwa" },
      { value: "ops", label: "GOPS, OPS lub centrum usług wspólnych" },
      { value: "szkola_zespol", label: "Szkoła, przedszkole lub zespół szkół" },
      { value: "instytucja_kultury", label: "Biblioteka lub dom kultury" },
      { value: "zaklad_budzetowy", label: "Zakład budżetowy" },
      { value: "jednostka_budzetowa", label: "Inna jednostka budżetowa" },
      { value: "spolka_komunalna", label: "Spółka komunalna wykonująca zadania użyteczności publicznej" },
      { value: "inna", label: "Inna" },
    ],
  },
  charakter: {
    tytul:
      "Czy to jednostka samorządowa (budżetowa, zakład, instytucja kultury), czy na przykład szkoła niepubliczna lub stowarzyszenie?",
    podpowiedz:
      "Kalkulator rozstrzyga jednostki samorządowe. Szkoła niepubliczna i stowarzyszenie wymagają osobnej oceny według art. 5 i załączników nr 1–2.",
    typ: "radio",
    opcje: [
      { value: "samorzadowa", label: "Jednostka samorządowa" },
      {
        value: "inna",
        label: "Inna — na przykład szkoła niepubliczna albo stowarzyszenie",
      },
    ],
  },
  etaty: {
    tytul:
      "Ile etatów (na umowę o pracę, w przeliczeniu na pełny wymiar) zatrudniał urząd 1 stycznia bieżącego roku?",
    typ: "liczba",
  },
  woda: {
    tytul:
      "Czy w strukturze urzędu działa komórka dostarczająca wodę (zbiorowe zaopatrzenie w wodę)?",
    podpowiedz:
      "Odpowiedź „tak” daje podmiot kluczowy. FAQ Ministerstwa Cyfryzacji, pytanie 3.24 (czerwiec 2026 r.), uznaje zbiorowe zaopatrzenie w wodę za istotną część działalności takiego urzędu. Samo FAQ nie jest aktem wiążącym.",
    typ: "radio",
    opcje: [
      { value: "tak", label: "Tak" },
      { value: "nie", label: "Nie" },
    ],
  },
  sektor: {
    tytul:
      "Czy jednostka świadczy wodę pitną, odprowadza ścieki, odbiera odpady lub dostarcza ciepło?",
    podpowiedz:
      "Odpowiedź „tak” nie nadaje statusu. Załączniki rozróżniają istotną część działalności, podstawową działalność i wielkość przedsiębiorstwa. Tego kalkulator nie rozstrzyga, więc wynik brzmi: wymaga indywidualnej analizy. Wyjątkiem jest urząd gminy: o jego komórce wody pyta osobne pytanie.",
    typ: "radio",
    opcje: [
      { value: "tak", label: "Tak" },
      { value: "nie", label: "Nie" },
    ],
  },
  ict: {
    tytul:
      "Czy jednostka realizuje zadanie publiczne z użyciem systemów informacyjnych (e-dziennik, system finansowo-księgowy, BIP, ePUAP)?",
    podpowiedz:
      "Domyślnie: tak. Obowiązki KSC dotyczą podmiotu publicznego, który wykorzystuje system informacyjny do zadania publicznego (art. 5 ust. 2 pkt 8 i art. 16d). Przy jednostce budżetowej odpowiedź „nie” jest zwykle mało prawdopodobna.",
    typ: "radio",
    domyslnie: "tak",
    opcje: [
      { value: "tak", label: "Tak" },
      { value: "nie", label: "Nie" },
    ],
  },
  powierzenie: {
    tytul:
      "Czy obsługę cyberbezpieczeństwa powierzono innej jednostce (jednostka wyznaczona lub porozumienie)?",
    podpowiedz:
      "Od tego zależy, kto wykonuje obowiązki i kto zgłasza incydenty. Nie zmienia to statusu kluczowy albo ważny.",
    typ: "radio",
    opcje: [
      { value: "tak", label: "Tak" },
      { value: "nie", label: "Nie" },
      { value: "nie_wiem", label: "Nie wiem" },
    ],
  },
  wykaz: {
    tytul: "Czy jednostka dostała zawiadomienie o wpisie do Wykazu KSC?",
    podpowiedz:
      "Podmioty publiczne wpisuje z urzędu minister cyfryzacji. Sześć miesięcy na uzupełnienie danych liczy się od doręczenia wezwania, niekoniecznie od samego zawiadomienia (art. 7b ust. 2).",
    typ: "radio",
    opcje: [
      { value: "tak", label: "Tak" },
      { value: "nie", label: "Nie" },
      { value: "nie_wiem", label: "Nie wiem" },
    ],
  },
};

const ZNANE_RODZAJE = new Set(PYTANIA.rodzaj.opcje.map((opcja) => opcja.value));

export const WYMOGI_ZALACZNIKA_4 = [
  "Inwentaryzacja produktów ICT, usług ICT i procesów ICT służących do przetwarzania informacji.",
  "Kontrola wersji używanego oprogramowania i — gdy to możliwe — kontrola jego instalacji, także na urządzeniach mobilnych.",
  "Ochrona informacji przed kradzieżą, nieuprawnionym dostępem, uszkodzeniem albo zakłóceniem.",
  "Dopuszczenie do systemów tylko osób z uprawnieniami i środki blokujące dostęp nieautoryzowany.",
  "Przyznawanie minimalnych uprawnień potrzebnych do zadań.",
  "Bezzwłoczne cofanie uprawnień, a przy przerwie w obowiązkach trwającej co najmniej miesiąc — ich zawieszanie.",
  "Zmiana zakresu uprawnień, gdy zmieniają się zadania.",
  "Podstawowe zasady bezpiecznej pracy mobilnej i pracy na odległość.",
  "Kontrola poczty elektronicznej z mechanizmami ustawy o zwalczaniu nadużyć w komunikacji elektronicznej.",
  "Kopie zapasowe odseparowane logicznie i fizycznie od danych w systemach zadania publicznego.",
  "Test kompletności kopii i możliwości odtworzenia danych.",
  "Przygotowana i przetestowana procedura na wypadek awarii albo incydentu.",
  "Oprogramowanie antywirusowe.",
  "Zasady cyberhigieny dla pracowników i dla kierownika.",
  "Monitorowanie cyklu życia i źródeł dystrybucji produktów ICT.",
  "Stabilne wersje produktów i usług ICT, bez znanych krytycznych podatności, które istotnie obniżają bezpieczeństwo.",
  "Szkolenie osób przetwarzających informacje: rodzaje cyberzagrożeń, cyberhigiena, reakcja na incydent i skutki naruszenia.",
  "Procedury i zasady działania na wypadek cyberzagrożenia albo incydentu.",
];

const TERMIN_ROZDZIAL_3 =
  "Do 3 kwietnia 2027 r., jeżeli przesłanki były spełnione 3 kwietnia 2026 r. (art. 33 ust. 1 ustawy nowelizującej). Jeżeli jednostka spełniła je później — 12 miesięcy od tego dnia (art. 16 pkt 1 ustawy o KSC).";

const NAZWA = Object.fromEntries(
  PYTANIA.rodzaj.opcje.map((opcja) => [opcja.value, opcja.label]),
);

export function podpowiedzEtatow(rok) {
  return `Status urzędu dzieli załącznik nr 1 punkt 4: osoby na umowie o pracę, w przeliczeniu na pełny wymiar, według stanu na 1 stycznia ${rok} r. Próg podmiotu kluczowego to co najmniej 50. Zlecenie, dzieło i samozatrudnienie nie wchodzą do progu. Deklaracja w Wykazie (art. 7 ust. 2 pkt 13) pyta o liczbę osób na dzień sprawozdania finansowego. Ta druga data nie przesuwa progu z załącznika.`;
}

export function formatujDatePL(iso) {
  const czesci = odczytajDate(iso);
  if (!czesci) return null;
  return `${czesci.dzien} ${MIESIACE[czesci.miesiac - 1]} ${czesci.rok} r.`;
}

export function dodajMiesiace(iso, miesiace) {
  const czesci = odczytajDate(iso);
  if (!czesci || !Number.isInteger(miesiace)) return null;
  const indeks = czesci.miesiac - 1 + miesiace;
  const rok = czesci.rok + Math.floor(indeks / 12);
  const miesiac = ((indeks % 12) + 12) % 12;
  const ostatni = new Date(Date.UTC(rok, miesiac + 1, 0)).getUTCDate();
  const dzien = Math.min(czesci.dzien, ostatni);
  const wynik = new Date(Date.UTC(rok, miesiac, dzien));
  const tekst = wynik.toISOString().slice(0, 10);
  return tekst;
}

export function parsujEtaty(raw) {
  if (typeof raw === "number") {
    if (!Number.isFinite(raw) || raw < 0) {
      return { ok: false, blad: "Podaj liczbę etatów równą albo większą od zera." };
    }
    return { ok: true, value: raw };
  }
  if (raw === undefined || raw === null) {
    return { ok: false, blad: "Podaj liczbę etatów według stanu na 1 stycznia." };
  }
  const tekst = String(raw).trim().replace(",", ".");
  if (tekst === "") {
    return { ok: false, blad: "Podaj liczbę etatów według stanu na 1 stycznia." };
  }
  if (!/^\d+(\.\d+)?$/.test(tekst)) {
    return { ok: false, blad: "Użyj liczby, na przykład 30 albo 49,5." };
  }
  const value = Number(tekst);
  if (value > 100000) {
    return { ok: false, blad: "Sprawdź liczbę etatów — wartość wygląda na zbyt dużą." };
  }
  return { ok: true, value };
}

/**
 * Port reguły ze specyfikacji. Nie zna pytania o charakter jednostki:
 * szkołę niepubliczną odcina dopiero `rozstrzygnij`.
 */
export function ocen(i) {
  const uwagi = [];
  switch (i.unit) {
    case "starostwo":
      return {
        status: "KLUCZOWY",
        podstawa:
          "art. 5 ust. 1 pkt 4 lit. d; zał. 1, sektor Podmioty publiczne, pkt 3",
        uwagi,
      };
    case "urzad_marszalkowski":
      return {
        status: "KLUCZOWY",
        podstawa: "art. 5 ust. 1 pkt 4 lit. d; zał. 1, pkt 2",
        uwagi,
      };
    case "urzad_gminy":
      if ((i.etaty ?? 0) >= 50) {
        return {
          status: "KLUCZOWY",
          podstawa:
            "zał. 1, pkt 4 (≥ 50 etatów na umowę o pracę, stan na 1 stycznia)",
          uwagi,
        };
      }
      if (i.woda) {
        return {
          status: "KLUCZOWY",
          podstawa:
            "art. 5 ust. 1 pkt 4 lit. g; zał. 1, sektor Zaopatrzenie w wodę pitną; FAQ MC 3.24",
          uwagi,
        };
      }
      return {
        status: "WAZNY",
        podstawa: "art. 5 ust. 2 pkt 8 (samorządowa jednostka budżetowa)",
        uwagi: ["Brak progu 50 etatów = podmiot ważny publiczny"],
      };
    case "ops":
    case "szkola_zespol":
    case "instytucja_kultury":
    case "zaklad_budzetowy":
    case "jednostka_budzetowa":
      if (i.sektorKomunalny) {
        return {
          status: "ANALIZA",
          podstawa:
            "zał. 1 (woda, ścieki, odpady, ciepło) oraz art. 5 ust. 1 pkt 1, ust. 2 pkt 1 i ust. 5 — wymaga indywidualnej analizy",
          uwagi,
        };
      }
      if (!i.zadaniePubliczneIct) {
        return {
          status: "POZA",
          podstawa:
            "art. 5 ust. 2 pkt 8 wymaga zadania publicznego z użyciem systemów informacyjnych",
          uwagi: ["Zwykle nieprawdopodobne — zweryfikuj"],
        };
      }
      if (i.unit === "szkola_zespol") {
        uwagi.push(
          "Zespół szkół = jeden podmiot co do zasady (komunikat MC z 1.12.2026). Szkoła, która zachowała status odrębnej jednostki budżetowej, zostaje osobnym podmiotem (FAQ MC 2.58).",
        );
      }
      return {
        status: "WAZNY",
        podstawa: "art. 5 ust. 2 pkt 8; zał. 2, Podmioty publiczne",
        uwagi,
      };
    case "spolka_komunalna":
      if (i.sektorKomunalny) {
        return {
          status: "ANALIZA",
          podstawa:
            "art. 5 ust. 1 pkt 1, ust. 2 pkt 1 i ust. 4–5 oraz zał. 1 — wymaga indywidualnej analizy",
          uwagi,
        };
      }
      if (!i.zadaniePubliczneIct) {
        return {
          status: "POZA",
          podstawa:
            "art. 5 ust. 2 pkt 8 wymaga zadania publicznego z użyciem systemów informacyjnych",
          uwagi: ["Zwykle nieprawdopodobne — zweryfikuj"],
        };
      }
      return {
        status: "WAZNY",
        podstawa:
          "art. 5 ust. 2 pkt 8; zał. 2, spółki wykonujące zadania o charakterze użyteczności publicznej",
        uwagi,
      };
    default:
      return {
        status: "ANALIZA",
        podstawa: "inny podmiot — ręcznie wg art. 5 i zał. 1–2",
        uwagi,
      };
  }
}

export function kolejnosc(odp) {
  const a = odp || {};
  const ids = ["rodzaj"];
  const rodzaj = wartoscPytania("rodzaj", a);
  if (!rodzaj) return ids;

  if (rodzaj === "szkola_zespol" || rodzaj === "inna") {
    ids.push("charakter");
    const charakter = wartoscPytania("charakter", a);
    if (!charakter) return ids;
    if (charakter === "inna") {
      ids.push("powierzenie", "wykaz");
      return ids;
    }
  }

  if (rodzaj === "urzad_gminy") {
    ids.push("etaty");
    const etaty = wartoscPytania("etaty", a);
    if (etaty === undefined) return ids;
    if (etaty < 50) {
      ids.push("woda");
      if (wartoscPytania("woda", a) === undefined) return ids;
    }
  }

  if (czyPytanieSektor(rodzaj, a)) {
    ids.push("sektor");
    if (wartoscPytania("sektor", a) === undefined) return ids;
  }

  if (czyPytanieIct(rodzaj, a)) ids.push("ict");
  ids.push("powierzenie", "wykaz");
  return ids;
}

export function pierwszeBrakujace(odp) {
  const ids = kolejnosc(odp);
  return ids.find((id) => wartoscPytania(id, odp) === undefined) ?? null;
}

export function opisOdpowiedzi(odp) {
  return kolejnosc(odp)
    .filter((id) => wartoscPytania(id, odp) !== undefined)
    .map((id) => ({
      id,
      pytanie: PYTANIA[id].tytul,
      odpowiedz: etykietaOdpowiedzi(id, odp),
    }));
}

export function rozstrzygnij(odp) {
  const brakujace = pierwszeBrakujace(odp);
  if (brakujace) {
    return { kompletne: false, brakujace };
  }

  const rodzaj = wartoscPytania("rodzaj", odp);
  const charakter = wartoscPytania("charakter", odp);

  if ((rodzaj === "szkola_zespol" || rodzaj === "inna") && charakter === "inna") {
    return uzupelnij(
      {
        status: "POZA",
        podstawa: "Poza zakresem tego kalkulatora. Sprawdź art. 5 i załączniki nr 1–2.",
        uwagi: [
          "Kalkulator obejmuje jednostki samorządowe. Szkoła niepubliczna, stowarzyszenie albo inny podmiot spoza tego kręgu wymaga osobnej oceny według art. 5 i załączników nr 1–2.",
        ],
        powod: "niesamorzadowa",
        rodzajAnalizy: null,
      },
      odp,
    );
  }

  const ict = wartoscPytania("ict", odp);
  const ocena = ocen({
    unit: rodzaj,
    etaty: wartoscPytania("etaty", odp),
    woda: wartoscPytania("woda", odp) === true,
    zadaniePubliczneIct: ict === false ? false : true,
    sektorKomunalny: wartoscPytania("sektor", odp) === true,
  });

  const uwagi = [...ocena.uwagi];
  let powod = ocena.status === "POZA" ? "brak_ict" : null;
  let rodzajAnalizy = ocena.status === "ANALIZA" ? "indywidualna" : null;

  if (rodzaj === "urzad_marszalkowski") {
    uwagi.push(
      "Chodzi o urząd marszałkowski. Jednostki samorządu województwa z wyłączeń załącznika nr 1 pkt 2 — oświata, pomoc społeczna poza regionalnym ośrodkiem polityki społecznej, wojewódzki urząd pracy, parki krajobrazowe — oceń osobno.",
    );
  }

  if (rodzaj === "urzad_gminy" && wartoscPytania("woda", odp) === true && (wartoscPytania("etaty", odp) ?? 0) < 50) {
    uwagi.push(
      "FAQ Ministerstwa Cyfryzacji, pytanie 3.24 (aktualizacja z czerwca 2026 r.), uznaje taki urząd za podmiot kluczowy. Zbiorowe zaopatrzenie w wodę jest zadaniem własnym gminy, więc jest istotną częścią działalności urzędu, który wodę dostarcza. Wyłączenie z załącznika nr 1 MC odnosi do tej sytuacji i go nie stosuje. Samo FAQ zaznacza, że nie jest aktem wiążącym.",
    );
  }

  if (rodzaj === "szkola_zespol" && ocena.status === "WAZNY") {
    uwagi.push(
      "Samodzielna szkoła, która nie wchodzi w skład zespołu, pozostaje odrębnym podmiotem i uzupełnia dane na podstawie zawiadomienia o wpisie z urzędu.",
    );
  }

  if (rodzaj === "spolka_komunalna" && ocena.status === "WAZNY") {
    uwagi.push(
      "Jeżeli spółka prowadzi też inną działalność z załącznika nr 1 albo 2, na przykład transport albo energię, status może być inny. Tego kalkulator nie rozstrzyga.",
    );
  }

  if (powod === "brak_ict") {
    uwagi.splice(
      0,
      uwagi.length,
      "Zwykle nieprawdopodobne — zweryfikuj. Jednostka, która realizuje zadanie publiczne w systemach informacyjnych, jest objęta ustawą. Sprawdź zawiadomienie z Wykazu i w razie wątpliwości zapytaj prawnika.",
    );
  }

  return uzupelnij(
    {
      status: ocena.status,
      podstawa: ocena.podstawa,
      uwagi,
      powod,
      rodzajAnalizy,
    },
    odp,
  );
}

export const PRZYKLADY = [
  {
    id: "gmina-60",
    nazwa: "Gmina, 60 etatów",
    odp: { rodzaj: "urzad_gminy", etaty: 60, powierzenie: "nie", wykaz: "nie" },
    status: "KLUCZOWY",
    etykieta: "Podmiot kluczowy",
  },
  {
    id: "gmina-30",
    nazwa: "Gmina, 30 etatów",
    dopisek:
      "Bez komórki dostarczającej wodę. Z taką komórką wynik jest kluczowy na podstawie FAQ MC 3.24.",
    odp: { rodzaj: "urzad_gminy", etaty: 30, woda: false, powierzenie: "nie", wykaz: "nie" },
    status: "WAZNY",
    etykieta: "Podmiot ważny publiczny",
  },
  {
    id: "starostwo",
    nazwa: "Starostwo",
    odp: { rodzaj: "starostwo", powierzenie: "nie", wykaz: "nie" },
    status: "KLUCZOWY",
    etykieta: "Podmiot kluczowy",
  },
  {
    id: "gops",
    nazwa: "GOPS",
    odp: { rodzaj: "ops", sektor: false, ict: true, powierzenie: "nie", wykaz: "nie" },
    status: "WAZNY",
    etykieta: "Podmiot ważny publiczny",
  },
  {
    id: "szkola-publiczna",
    nazwa: "Szkoła publiczna",
    odp: {
      rodzaj: "szkola_zespol",
      charakter: "samorzadowa",
      sektor: false,
      ict: true,
      powierzenie: "nie",
      wykaz: "nie",
    },
    status: "WAZNY",
    etykieta: "Podmiot ważny publiczny",
  },
  {
    id: "szkola-niepubliczna",
    nazwa: "Szkoła niepubliczna",
    odp: { rodzaj: "szkola_zespol", charakter: "inna", powierzenie: "nie", wykaz: "nie" },
    status: "POZA",
    etykieta: "Poza zakresem kalkulatora",
  },
];

function uzupelnij(ocena, odp) {
  const { status, powod, rodzajAnalizy } = ocena;
  const etykieta = etykietaStatusu(status, rodzajAnalizy, powod);
  const wstepne = rodzajAnalizy === "sektorowa";
  const zakres = zbudujZakres(status, wstepne);
  const obowiazki = zbudujObowiazki(status, rodzajAnalizy, powod);
  return {
    kompletne: true,
    status,
    etykieta,
    klasa: klasaStatusu(status),
    powod,
    rodzajAnalizy,
    podstawa: ocena.podstawa,
    zdanie: zdanie(odp, status, powod),
    uwagi: ocena.uwagi,
    komunikaty: komunikatyDodatkowe(odp, powod),
    odpowiedzi: opisOdpowiedzi(odp),
    obowiazki,
    obowiazkiWstepne: wstepne,
    wymogi: zakres && zakres.szbi === "zal4" ? WYMOGI_ZALACZNIKA_4 : [],
    zakres,
    zastrzezenie: ZASTRZEZENIE,
    stanPrawny: STAN_PRAWNY,
    stanPrawnyOpis: STAN_PRAWNY_OPIS,
  };
}

function etykietaStatusu(status, rodzajAnalizy, powod) {
  if (status === "KLUCZOWY") return "Podmiot kluczowy";
  if (status === "WAZNY") return "Podmiot ważny publiczny";
  if (status === "ANALIZA" && rodzajAnalizy === "indywidualna") return "Wymaga indywidualnej analizy";
  if (status === "ANALIZA") return "Wymaga analizy sektorowej";
  if (powod === "niesamorzadowa") return "Poza zakresem kalkulatora";
  return "Poza zakresem (mało prawdopodobne)";
}

function klasaStatusu(status) {
  if (status === "KLUCZOWY") return "kluczowy";
  if (status === "WAZNY") return "wazny";
  if (status === "ANALIZA") return "analiza";
  return "poza";
}

function zbudujZakres(status, wstepne) {
  if (status === "KLUCZOWY") {
    return {
      wstepny: false,
      szbi: "art8",
      szbiDo: DATY.szbi,
      osobyKontaktowe: 2,
      wczesneOstrzezenie: true,
      zgloszenie72h: true,
      sprawozdanieKoncowe: true,
      audytOkresowy: true,
      audytDo: DATY.audytIKary,
      karyOd: DATY.audytIKary,
      szkolenie: true,
    };
  }
  if (status === "WAZNY" || wstepne) {
    return {
      wstepny: wstepne,
      szbi: "zal4",
      szbiDo: DATY.szbi,
      osobyKontaktowe: 1,
      wczesneOstrzezenie: false,
      zgloszenie72h: true,
      sprawozdanieKoncowe: false,
      audytOkresowy: false,
      audytDo: null,
      karyOd: DATY.audytIKary,
      szkolenie: true,
    };
  }
  return null;
}

function zbudujObowiazki(status, rodzajAnalizy, powod) {
  if (status === "KLUCZOWY") return obowiazkiKluczowy();
  if (status === "WAZNY" || rodzajAnalizy === "sektorowa") return obowiazkiWazny();
  if (powod === "niesamorzadowa") {
    return [
      obowiazek(
        "brak",
        "Brak listy obowiązków z tego kalkulatora",
        "Podmiot spoza jednostki samorządowej nie dostaje tu harmonogramu KSC. Jeżeli jednak spełnia kryteria z art. 5 albo z załączników nr 1–2, obowiązki liczy się od dnia spełnienia przesłanek.",
        "Nie wyznaczono.",
        "art. 5; zał. 1 i 2",
      ),
    ];
  }
  if (powod === "brak_ict") {
    return [
      obowiazek(
        "brak",
        "Brak listy obowiązków przy tej odpowiedzi",
        "Przy odpowiedzi „nie” kalkulator nie przypisuje obowiązków. Jeśli jednostka jednak prowadzi e-dziennik, księgowość, BIP albo ePUAP, wróć do pytania i zaznacz „tak” — pokaże się lista podmiotu ważnego publicznego.",
        "Nie wyznaczono.",
        "art. 5 ust. 2 pkt 8; art. 16d",
      ),
    ];
  }
  return [
    obowiazek(
      "brak",
      "Brak automatycznej listy obowiązków",
      "Ten podmiot trzeba ocenić ręcznie. Dopiero po ustaleniu, że jest podmiotem kluczowym albo ważnym, stosuje się terminy z art. 16 i art. 33 ustawy nowelizującej.",
      "Zależą od ustalonego statusu.",
      "art. 5; zał. 1 i 2",
    ),
  ];
}

function obowiazkiKluczowy() {
  return [
    obowiazek(
      "szbi",
      "Wdrożenie pełnego SZBI",
      "System zarządzania bezpieczeństwem informacji według art. 8 ust. 1: szacowanie ryzyka i środki proporcjonalne do ryzyka, w tym ciągłość działania, łańcuch dostaw, kontrola dostępu i zarządzanie aktywami. Podmiot publiczny uwzględnia też system informacyjny dostarczany przez inny podmiot publiczny (art. 8 ust. 4). Załącznik nr 4 jest reżimem podmiotu ważnego publicznego i nie zastępuje art. 8 ust. 1.",
      TERMIN_ROZDZIAL_3,
      "art. 8 ust. 1 i 4, art. 16 pkt 1 ustawy o KSC; art. 33 ust. 1 ustawy nowelizującej",
    ),
    obowiazek(
      "kontakt",
      "Co najmniej dwie osoby do kontaktu",
      "Podmiot kluczowy wyznacza co najmniej dwie osoby odpowiedzialne za kontakty z podmiotami krajowego systemu cyberbezpieczeństwa.",
      "Obowiązek ciągły.",
      "art. 9 ust. 1 pkt 1 ustawy o KSC",
    ),
    obowiazekIncydentow(true),
    obowiazek(
      "audyt",
      "Audyt bezpieczeństwa",
      "Podmiot kluczowy przeprowadza audyt na własny koszt co najmniej raz na 3 lata, licząc od raportu z poprzedniego audytu. Kopię raportu przekazuje organowi w ciągu 3 dni roboczych od otrzymania. Audytu nie prowadzi osoba, która realizuje w jednostce zadania z art. 8 oraz art. 9–13, ani osoba, która robiła to w ciągu roku przed audytem. Byłemu operatorowi usługi kluczowej, który audyt z art. 15 już wykonał, nie stosuje się terminu pierwszego audytu z art. 16 pkt 2. Małe jednostki samorządowe zwykle nie były takimi operatorami.",
      "Pierwszy audyt do 3 kwietnia 2028 r., jeżeli przesłanki były spełnione 3 kwietnia 2026 r. (art. 33 ust. 2 ustawy nowelizującej). Jeżeli później — 24 miesiące od dnia spełnienia przesłanek (art. 16 pkt 2). Kolejne audyty co najmniej raz na 3 lata.",
      "art. 15 ust. 1, 1a i 2a, art. 16 pkt 2 ustawy o KSC; art. 25 i art. 33 ust. 2 ustawy nowelizującej",
    ),
    obowiazekSzkolenie(),
    obowiazekNiekaralnosc(),
    obowiazekDokumentacja(),
    obowiazekWww(),
    obowiazekKierownik(),
    obowiazekWykaz(),
    obowiazek(
      "kary",
      "Kary pieniężne",
      `${TEKST_KAR} Dla podmiotu kluczowego kara z ust. 3 nie może przekroczyć 10 mln euro albo 2% przychodu z działalności gospodarczej w poprzednim roku obrotowym — stosuje się kwotę wyższą — i nie może być niższa niż 20 000 zł. Kierownik podmiotu publicznego: do 100% wynagrodzenia liczonego jak ekwiwalent za urlop, a do 300%, gdy podmiot podlega ustawie także z innego sektora załącznika nr 1 lub 2.`,
      TERMIN_KAR,
      "art. 73 ust. 3 i 5, art. 73a ust. 4 i 5 ustawy o KSC; art. 35 ustawy nowelizującej",
    ),
    obowiazekObsluga(true),
  ];
}

function obowiazkiWazny() {
  return [
    obowiazek(
      "szbi",
      "Wdrożenie SZBI według załącznika nr 4",
      "Podmiot ważny publiczny nie stosuje pełnego art. 8 ust. 1. Opracowuje, wdraża i utrzymuje SZBI spełniający załącznik nr 4: część I ma 18 wymogów, od inwentaryzacji ICT po procedury na wypadek incydentu. System przegląda się co najmniej raz w roku. Podmiot publiczny uwzględnia też system informacyjny dostarczany przez inny podmiot publiczny.",
      TERMIN_ROZDZIAL_3,
      "art. 8 ust. 3 i 4, art. 16 pkt 1 ustawy o KSC; zał. 4 część I i III; art. 33 ust. 1 ustawy nowelizującej",
    ),
    obowiazek(
      "kontakt",
      "Co najmniej jedna osoba do kontaktu",
      "Podmiot ważny będący podmiotem publicznym wyznacza co najmniej jedną osobę odpowiedzialną za kontakty z innymi podmiotami kluczowymi lub ważnymi.",
      "Obowiązek ciągły.",
      "art. 9 ust. 3 ustawy o KSC",
    ),
    obowiazekIncydentow(false),
    obowiazek(
      "audyt",
      "Brak obowiązku okresowego audytu",
      "Audyt co najmniej raz na 3 lata z art. 15 ust. 1 dotyczy podmiotu kluczowego. Organ może nakazać audyt zewnętrzny podmiotowi ważnemu, gdy wystąpi incydent poważny albo inne naruszenie ustawy.",
      "Nie ma terminu pierwszego audytu. Audyt nakazany — w terminie z decyzji organu.",
      "art. 15 ust. 1 i 1b ustawy o KSC",
    ),
    obowiazekSzkolenie(),
    obowiazekNiekaralnosc(),
    obowiazekDokumentacja(),
    obowiazekWww(),
    obowiazekKierownik(),
    obowiazekWykaz(),
    obowiazek(
      "kary",
      "Kary pieniężne",
      `${TEKST_KAR} Dla podmiotu ważnego kara z ust. 4 nie może przekroczyć 7 mln euro albo 1,4% przychodu z działalności gospodarczej w poprzednim roku obrotowym i nie może być niższa niż 15 000 zł. Przepis nie każe brać kwoty wyższej. Podmiot ważny będący podmiotem publicznym podlega karze, gdy nie wykonuje SZBI z art. 8 ust. 3. Kierownik podmiotu publicznego: do 100% wynagrodzenia, a do 300%, gdy podmiot podlega ustawie także z innego sektora.`,
      TERMIN_KAR,
      "art. 73 ust. 1c, 4 i 5, art. 73a ust. 5 ustawy o KSC; art. 35 ustawy nowelizującej",
    ),
    obowiazekObsluga(false),
  ];
}

function obowiazekIncydentow(kluczowy) {
  if (kluczowy) {
    return obowiazek(
      "incydenty",
      "Zgłaszanie incydentów poważnych: 24 godziny, 72 godziny i sprawozdanie",
      "Wczesne ostrzeżenie nie później niż w 24 godziny od wykrycia, zgłoszenie incydentu nie później niż w 72 godziny i sprawozdanie końcowe nie później niż w ciągu miesiąca od zgłoszenia. Jeśli obsługa trwa dłużej, jest sprawozdanie z postępu, a sprawozdanie końcowe składa się w ciągu miesiąca od jej zakończenia. Do komunikatu, że CSIRT sektorowy osiągnął zdolność operacyjną, zgłoszenia idą do CSIRT MON, CSIRT NASK albo CSIRT GOV. CSIRT sektorowy ma powstać w terminie 18 miesięcy od wejścia nowelizacji w życie.",
      "Gdy obowiązek już działa, terminy liczy się od wykrycia incydentu. Podmiot, który spełniał przesłanki 3 kwietnia 2026 r., wdraża obowiązki rozdziału 3 — w tym zgłaszanie incydentów — do 3 kwietnia 2027 r. Były operator usługi kluczowej stosuje nowe zgłoszenia w ciągu 6 miesięcy od wejścia nowelizacji w życie.",
      "art. 11 ust. 1 pkt 4, 4a i 4c, art. 12b ustawy o KSC; art. 42 i 44 ustawy nowelizującej",
    );
  }
  return obowiazek(
    "incydenty",
    "Zgłoszenie incydentu poważnego w 72 godziny",
    "Podmiot ważny publiczny zgłasza incydent poważny nie później niż w 72 godziny od wykrycia. Nie składa wczesnego ostrzeżenia, sprawozdania okresowego, sprawozdania z postępu ani sprawozdania końcowego. Do komunikatu o zdolności operacyjnej CSIRT sektorowego zgłoszenie kieruje się do CSIRT MON, CSIRT NASK albo CSIRT GOV.",
    "72 godziny od wykrycia, gdy obowiązek już działa. Wdrożenie obowiązków rozdziału 3: do 3 kwietnia 2027 r., jeżeli przesłanki były spełnione 3 kwietnia 2026 r.",
    "art. 11 ust. 1 pkt 4a, art. 12c ustawy o KSC; art. 42 i 44 ustawy nowelizującej",
  );
}

function obowiazekSzkolenie() {
  return obowiazek(
    "szkolenie",
    "Szkolenie kierownika raz w roku",
    "Kierownik oraz osoba, której powierzono jego obowiązki w zakresie cyberbezpieczeństwa, przechodzą szkolenie raz w roku kalendarzowym. Udział trzeba udokumentować. W urzędzie gminy kierownikiem jest wójt albo burmistrz, w starostwie starosta, w szkole i w GOPS dyrektor.",
    "Raz w każdym roku kalendarzowym.",
    "art. 8e ustawy o KSC",
  );
}

function obowiazekNiekaralnosc() {
  return obowiazek(
    "niekaralnosc",
    "Informacja z Krajowego Rejestru Karnego",
    "Zanim osoba zacznie realizować zadania z art. 8 albo art. 11, przedstawia informację z Krajowego Rejestru Karnego o niekaralności za przestępstwa przeciwko ochronie informacji. Przy uzasadnionym podejrzeniu skazania jednostka wzywa do ponownej informacji.",
    "Przed dopuszczeniem do zadań.",
    "art. 8f ustawy o KSC",
  );
}

function obowiazekDokumentacja() {
  return obowiazek(
    "dokumentacja",
    "Dokumentacja SZBI i nadzór nad nią",
      "Trzeba opracować, stosować i aktualizować dokumentację bezpieczeństwa systemu informacyjnego oraz nadzorować jej dostępność, ochronę i wersje. Co do zasady przechowuje się ją co najmniej 2 lata od wycofania albo zakończenia świadczenia usługi. Ten okres liczy się od 1 stycznia roku następującego po roku, w którym wygasa okres przechowywania. Zniszczenie potwierdza protokół brakowania. Tych zasad nie stosuje się do podmiotów podlegających ustawie o narodowym zasobie archiwalnym i archiwach. Jednostki samorządowe zwykle prowadzą dokumentację według przepisów archiwalnych.",
      "Na bieżąco. Okres 2 lat — tylko gdy nie obowiązują przepisy archiwalne.",
    "art. 10 ustawy o KSC",
  );
}

function obowiazekWww() {
  return obowiazek(
    "www",
    "Informacje i zgłaszanie zagrożeń na stronie internetowej",
    "Użytkownik usługi ma dostać wiedzę o cyberzagrożeniach i możliwość zgłoszenia zagrożenia, incydentu albo podatności. Informację o zagrożeniach można spełnić hiperłączem do strony organu właściwego albo CSIRT MON, CSIRT NASK, CSIRT GOV lub CSIRT sektorowego.",
    "Obowiązek ciągły.",
    "art. 9 ust. 1 pkt 2 i 3 oraz ust. 4 ustawy o KSC",
  );
}

function obowiazekKierownik() {
  return obowiazek(
    "kierownik",
    "Odpowiedzialność kierownika",
    "Kierownik odpowiada za obowiązki z zakresu cyberbezpieczeństwa także wtedy, gdy powierzył je innej osobie za jej zgodą. Podejmuje decyzje o SZBI, planuje środki, rozdziela zadania i dba, by personel znał wewnętrzne regulacje.",
    "Obowiązek ciągły.",
    "art. 8c i art. 8d ustawy o KSC",
  );
}

function obowiazekWykaz() {
  return obowiazek(
    "wykaz",
    "Wpis do Wykazu i system S46",
      "Podmioty publiczne wpisuje do Wykazu z urzędu minister cyfryzacji. Jednostka nie składa własnego wniosku o wpis. Po doręczeniu zawiadomienia o wpisie i wezwania uzupełnia brakujące dane w ciągu 6 miesięcy (art. 7b ust. 2). Termin 3 października 2026 r. już minął: dotyczył harmonogramu z art. 34 ust. 3 dla podmiotów, które wpisują się same (FAQ Ministerstwa Cyfryzacji, pytanie 3.1). Źródło: komunikat Ministerstwa Cyfryzacji na gov.pl, " +
      ZRODLO_WYKAZU +
      ". Jeżeli zawiadomienia nie było, sprawdź Wykaz oraz skrzynkę ePUAP albo e-Doręczeń. Po wpisie podmiot korzysta z systemu teleinformatycznego, o którym mowa w art. 46 (S46). To obowiązek rozdziału 3, więc dla podmiotu objętego 3 kwietnia 2026 r. termin wdrożenia wypada 3 kwietnia 2027 r.",
    "Uzupełnienie danych: 6 miesięcy od doręczenia wezwania. Zmiana danych: 14 dni. S46: od wpisu, a dla podmiotów objętych 3 kwietnia 2026 r. — do 3 kwietnia 2027 r.",
    "art. 7a ust. 2 pkt 3, art. 7b ust. 2, art. 7c ust. 1 i 3, art. 9 ust. 1 pkt 4 ustawy o KSC; art. 34 ust. 3 ustawy nowelizującej",
  );
}

function obowiazekObsluga(kluczowy) {
  const zgloszenia = kluczowy
    ? "Jednostka wyznaczona zgłasza w imieniu obsługiwanej wczesne ostrzeżenie, zgłoszenie, sprawozdanie okresowe i sprawozdanie końcowe."
    : "Przy podmiocie ważnym publicznym art. 12c zostawia samo zgłoszenie w 72 godziny. Art. 16h wymienia szerszy zestaw, ale nie przywraca ostrzeżenia ani sprawozdań wyłączonych przez art. 12c.";
  return obowiazek(
    "obsluga",
    "Wspólna obsługa albo porozumienie",
    `Jednostka samorządu może zapewnić wspólną obsługę obowiązków albo powierzyć je porozumieniem innej jednostce. ${zgloszenia} Jednostka wyznaczona wskazuje osobę kontaktową. Obsługiwana jednostka przekazuje informacje o incydentach i wykonuje decyzje kierownika jednostki wyznaczonej w sprawie SZBI.`,
    "Porozumienia administracyjne obowiązujące 3 kwietnia 2026 r. zachowują moc do wyznaczenia jednostki obsługującej, nie dłużej niż do 3 kwietnia 2028 r.",
    "art. 16e ust. 5 i 6, art. 16f i art. 16h ustawy o KSC; art. 12c; art. 43 ustawy nowelizującej",
  );
}

function obowiazek(id, tytul, opis, termin, podstawa) {
  return { id, tytul, opis, termin, podstawa };
}

function komunikatyDodatkowe(odp, powod) {
  const komunikaty = [];
  const przedrostek =
    powod === "niesamorzadowa" ? "Gdyby podmiot jednak podlegał ustawie: " : "";
  const powierzenie = wartoscPytania("powierzenie", odp);
  const wykaz = wartoscPytania("wykaz", odp);

  if (powierzenie === "tak") {
    komunikaty.push(
      `${przedrostek}Jednostka wyznaczona realizuje zadania i zgłasza incydenty w imieniu jednostek obsługiwanych (art. 16e–16h). Dotychczasowe porozumienia są ważne najdłużej do 3 kwietnia 2028 r. (art. 43 ustawy nowelizującej).`,
    );
  } else if (powierzenie === "nie_wiem" && powod !== "niesamorzadowa") {
    komunikaty.push(
      "Ustal, czy obsługę powierzono innej jednostce. Jednostka wyznaczona realizuje zadania i zgłasza incydenty w imieniu obsługiwanych (art. 16e–16h). Dotychczasowe porozumienia są ważne najdłużej do 3 kwietnia 2028 r. (art. 43 ustawy nowelizującej).",
    );
  }

  if (wykaz === "tak") {
    let tekst = `${przedrostek}Dane w Wykazie trzeba uzupełnić w ciągu 6 miesięcy od doręczenia wezwania (art. 7b ust. 2).`;
    const data = typeof odp.wykazData === "string" ? odp.wykazData : "";
    const termin = dodajMiesiace(data, 6);
    if (termin) {
      tekst += ` Jeżeli wezwanie doręczono ${formatujDatePL(data)}, termin uzupełnienia wypada ${formatujDatePL(termin)}.`;
    } else {
      tekst +=
        " Podaj datę doręczenia wezwania, jeśli ją znasz. Sześć miesięcy liczy się od wezwania, niekoniecznie od samego zawiadomienia o wpisie.";
    }
    komunikaty.push(tekst);
  } else if (wykaz === "nie" && powod !== "niesamorzadowa") {
    komunikaty.push(
      "3 października 2026 r. już minął. Podmioty publiczne wpisuje do Wykazu z urzędu minister cyfryzacji, a jednostka nie składa własnego wniosku o wpis. Po doręczeniu zawiadomienia i wezwania uzupełnia dane w ciągu 6 miesięcy (art. 7b ust. 2). Jeżeli zawiadomienia nie było, sprawdź Wykaz oraz skrzynkę ePUAP albo e-Doręczeń. Źródło: " +
        ZRODLO_WYKAZU,
    );
  } else if (wykaz === "nie_wiem" && powod !== "niesamorzadowa") {
    komunikaty.push(
      "Sprawdź, czy doręczono zawiadomienie o wpisie do Wykazu. Uzupełnienie danych: 6 miesięcy od doręczenia wezwania (art. 7b ust. 2).",
    );
  }

  if (powod === null && odp.rodzaj === "urzad_gminy" && wartoscPytania("woda", odp) === true) {
    komunikaty.push(
      "Źródło rozstrzygnięcia o wodzie: FAQ Ministerstwa Cyfryzacji, pytanie 3.24, https://cyber.gov.pl/assets/pdf/faq-ksc.pdf oraz https://www.cyber.gov.pl/faq. Gov.pl odsyła do tego FAQ.",
    );
  }
  return komunikaty;
}

function zdanie(odp, status, powod) {
  const rodzaj = odp.rodzaj;
  if (powod === "niesamorzadowa") {
    if (rodzaj === "szkola_zespol") {
      return "Szkoła niepubliczna albo inny podmiot spoza jednostki samorządowej jest poza zakresem tego kalkulatora. Sprawdź art. 5 i załączniki nr 1–2.";
    }
    return "Ten podmiot jest poza zakresem kalkulatora. Sprawdź art. 5 i załączniki nr 1–2.";
  }
  if (rodzaj === "starostwo") {
    return "Starostwo powiatowe jest podmiotem kluczowym, niezależnie od liczby etatów.";
  }
  if (rodzaj === "urzad_marszalkowski") {
    return "Urząd marszałkowski, czyli urząd samorządu województwa, jest podmiotem kluczowym.";
  }
  if (rodzaj === "urzad_gminy") {
    const n = wartoscPytania("etaty", odp);
    const zapis = formatLiczba(n);
    if (n >= 50) {
      return `Urząd gminy, który 1 stycznia zatrudniał ${zapis} osób na umowę o pracę w przeliczeniu na pełny wymiar, jest podmiotem kluczowym.`;
    }
    if (wartoscPytania("woda", odp) === true) {
      return `Urząd gminy poniżej progu 50 osób (podano ${zapis}), z komórką dostarczającą wodę, jest podmiotem kluczowym. Tak odpowiada FAQ Ministerstwa Cyfryzacji, pytanie 3.24.`;
    }
    return `Urząd gminy poniżej progu 50 osób (podano ${zapis}), bez komórki dostarczającej wodę, jest podmiotem ważnym publicznym.`;
  }
  if (powod === "brak_ict") {
    return `${NAZWA[rodzaj]} przy odpowiedzi „nie” na pytanie o systemy informacyjne wypada poza zakresem. Taki wynik jest zwykle mało prawdopodobny.`;
  }
  if (status === "ANALIZA" && rodzaj === "inna") {
    return "Ten podmiot wymaga indywidualnej analizy według art. 5 i załączników nr 1–2. Kalkulator nie nadaje mu statusu automatycznie.";
  }
  if (status === "ANALIZA") {
    return "Wynik: wymaga indywidualnej analizy. Zaznaczenie wody, ścieków, odpadów albo ciepła nie rozstrzyga statusu. Załącznik nr 1 stosuje wyłączenie, gdy taka działalność nie jest istotną częścią albo podstawową działalnością, a przy przedsiębiorcy o kluczu albo ważnym decyduje wielkość na dzień sprawozdania finansowego. FAQ 3.24 rozstrzyga tylko urząd gminy z komórką wody.";
  }
  if (rodzaj === "szkola_zespol") {
    return "Publiczna szkoła, przedszkole albo zespół szkół jest podmiotem ważnym publicznym.";
  }
  if (rodzaj === "ops") {
    return "GOPS, OPS albo centrum usług wspólnych jest podmiotem ważnym publicznym.";
  }
  if (rodzaj === "instytucja_kultury") {
    return "Samorządowa biblioteka albo dom kultury jest podmiotem ważnym publicznym.";
  }
  if (rodzaj === "jednostka_budzetowa") {
    return "Ta samorządowa jednostka budżetowa jest podmiotem ważnym publicznym.";
  }
  if (rodzaj === "spolka_komunalna" && status === "WAZNY") {
    return "Spółka wykonująca zadania o charakterze użyteczności publicznej, bez zaznaczonej wody, ścieków, odpadów i ciepła, jest podmiotem ważnym publicznym, jeżeli realizuje zadanie publiczne w systemach informacyjnych.";
  }
  if (rodzaj === "zaklad_budzetowy") {
    return "Zakład budżetowy, który nie wskazał usług wody, ścieków, odpadów ani ciepła, jest podmiotem ważnym publicznym.";
  }
  return etykietaStatusu(status, null, powod);
}

function czyPytanieSektor(rodzaj, odp) {
  if (
    rodzaj === "ops" ||
    rodzaj === "instytucja_kultury" ||
    rodzaj === "jednostka_budzetowa" ||
    rodzaj === "zaklad_budzetowy" ||
    rodzaj === "spolka_komunalna"
  ) {
    return true;
  }
  return rodzaj === "szkola_zespol" && wartoscPytania("charakter", odp) === "samorzadowa";
}

function czyPytanieIct(rodzaj, odp) {
  return czyPytanieSektor(rodzaj, odp) && wartoscPytania("sektor", odp) === false;
}

function wartoscPytania(id, odp) {
  const zrodlo = odp || {};
  if (id === "etaty") {
    const parsed = parsujEtaty(zrodlo.etaty);
    return parsed.ok ? parsed.value : undefined;
  }
  if (id === "woda" || id === "sektor" || id === "ict") return jakoBool(zrodlo[id]);
  if (id === "rodzaj") return ZNANE_RODZAJE.has(zrodlo.rodzaj) ? zrodlo.rodzaj : undefined;
  if (id === "charakter") {
    return zrodlo.charakter === "samorzadowa" || zrodlo.charakter === "inna"
      ? zrodlo.charakter
      : undefined;
  }
  if (id === "powierzenie" || id === "wykaz") {
    return zrodlo[id] === "tak" || zrodlo[id] === "nie" || zrodlo[id] === "nie_wiem"
      ? zrodlo[id]
      : undefined;
  }
  return undefined;
}

function jakoBool(value) {
  if (value === true || value === "tak") return true;
  if (value === false || value === "nie") return false;
  return undefined;
}

function etykietaOdpowiedzi(id, odp) {
  if (id === "etaty") return formatLiczba(wartoscPytania("etaty", odp));
  if (id === "woda" || id === "sektor" || id === "ict") {
    return wartoscPytania(id, odp) ? "tak" : "nie";
  }
  const value = wartoscPytania(id, odp);
  const opcja = PYTANIA[id].opcje.find((item) => item.value === value);
  if (id === "wykaz" && value === "tak" && odp.wykazData && formatujDatePL(odp.wykazData)) {
    return `${opcja.label} — wezwanie z ${formatujDatePL(odp.wykazData)}`;
  }
  return opcja ? opcja.label : String(value);
}

function formatLiczba(n) {
  if (!Number.isFinite(n)) return "";
  return String(n).replace(".", ",");
}

function odczytajDate(iso) {
  if (typeof iso !== "string") return null;
  const trafienie = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!trafienie) return null;
  const rok = Number(trafienie[1]);
  const miesiac = Number(trafienie[2]);
  const dzien = Number(trafienie[3]);
  if (miesiac < 1 || miesiac > 12 || dzien < 1 || dzien > 31) return null;
  const data = new Date(Date.UTC(rok, miesiac - 1, dzien));
  if (
    data.getUTCFullYear() !== rok ||
    data.getUTCMonth() !== miesiac - 1 ||
    data.getUTCDate() !== dzien
  ) {
    return null;
  }
  return { rok, miesiac, dzien };
}
