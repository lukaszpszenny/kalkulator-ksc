/**
 * Warstwa konwersji kalkulatora: znaczenie wyniku, gmina z wieloma
 * jednostkami, oś czasu, checklista załącznika nr 4, wspólna obsługa
 * i opis planowanego generatora. Status liczy nadal `ocen` z logic.js.
 */

import { ocen, parsujEtaty } from "./logic.js";

export const TERMIN_SZBI = "2027-04-03";

export const PIERWSZE_KROKI = [
  {
    nr: 1,
    tytul: "Ustal status",
    opis: "Sprawdź, czy jednostka jest kluczowa, ważna, czy wymaga indywidualnej analizy. Potem porównaj wynik z zawiadomieniem o wpisie do Wykazu.",
  },
  {
    nr: 2,
    tytul: "Wskaż odpowiedzialnych",
    opis: "Kierownik decyduje, kto prowadzi cyberbezpieczeństwo. Odpowiedzialność kierownika zostaje także wtedy, gdy powierzy obowiązki innej osobie (art. 8c).",
  },
  {
    nr: 3,
    tytul: "Zrób inwentaryzację",
    opis: "Spisz komputery, programy z wersjami i usługi, z których jednostka naprawdę korzysta. Na start wystarczą czas i decyzja kierownika, bez zakupu systemu.",
  },
];

export const CENY = [
  {
    id: "jednostka",
    zakres: "Jedna jednostka, na przykład szkoła, przedszkole, biblioteka albo GOPS",
    cena: "1 490–1 990 zł netto",
  },
  {
    id: "gmina",
    zakres: "Gmina do 5 jednostek",
    cena: "3 900–5 900 zł netto",
  },
  {
    id: "starostwo",
    zakres: "Starostwo do 15 jednostek",
    cena: "7 900–9 900 zł netto",
  },
];

export const POROWNANIE_KOSZTOW = [
  {
    kto: "Mirzec",
    opis: "10 ofert na dokumentację SZBI, audyt i szkolenia. Wybrana oferta: 21 156 zł brutto.",
    kwota: "21 156–57 810 zł brutto",
  },
  {
    kto: "Mrągowo",
    opis: "Wartość zamówienia obejmującego SZBI, audyty i szkolenia.",
    kwota: "17 800 zł",
  },
  {
    kto: "Żelechów",
    opis: "Część 4 zamówienia: dokumentacja i wdrożenie SZBI.",
    kwota: "30 430,20 zł",
  },
  {
    kto: "Koźmin, spółka",
    opis: "Wartość zamówienia publicznego. Zakres bywa szerszy niż same dokumenty.",
    kwota: "108 240 zł",
  },
  {
    kto: "ZWiK Tczew",
    opis: "Wartość zamówienia publicznego, kwota netto.",
    kwota: "72 500 zł netto",
  },
];

export const DOKUMENTY_GENERATORA = [
  {
    id: "dok-polityka",
    nazwa: "Polityka bezpieczeństwa informacji i zarządzenie kierownika o wdrożeniu SZBI",
  },
  {
    id: "dok-role",
    nazwa: "Role i odpowiedzialności: kierownik, osoba odpowiedzialna za cyberbezpieczeństwo i osoby do kontaktu",
  },
  {
    id: "dok-aktywa",
    nazwa: "Rejestr aktywów: sprzęt, oprogramowanie z wersjami, usługi w chmurze i właściciele",
  },
  {
    id: "dok-ryzyko",
    nazwa: "Analiza ryzyka i rejestr ryzyk z prostą metodyką",
  },
  {
    id: "dok-incydenty",
    nazwa: "Procedura obsługi incydentów, formularz zgłoszenia i rejestr incydentów",
  },
  {
    id: "dok-ciaglosc",
    nazwa: "Plan ciągłości działania i odtwarzania usług",
  },
  {
    id: "dok-dostep",
    nazwa: "Polityka kontroli dostępu i uprawnień, w tym cofanie uprawnień i zawieszanie po miesiącu przerwy",
  },
  {
    id: "dok-kopie",
    nazwa: "Polityka kopii zapasowych oraz ochrony fizycznej i technicznej",
  },
  {
    id: "dok-poczta",
    nazwa: "Polityka poczty e-mail i narzędzi AI",
  },
  {
    id: "dok-dostawcy",
    nazwa: "Rejestr dostawców i klauzule bezpieczeństwa w umowach",
  },
  {
    id: "dok-szkolenia",
    nazwa: "Plan szkoleń, rejestr szkoleń i lista obecności, w tym szkolenie kierownika raz w roku",
  },
  {
    id: "dok-przeglad",
    nazwa: "Protokół rocznego przeglądu SZBI i rejestr dowodów działania",
  },
  {
    id: "dok-warianty",
    nazwa: "Warianty dokumentów dla urzędu, OPS, szkoły, przedszkola, biblioteki i starostwa",
  },
  {
    id: "dok-gmina",
    nazwa: "Zestaw dla wielu jednostek: wspólne polityki, dane każdej jednostki i tabela zgodności z 18 wymaganiami",
  },
];

export const FUNKCJE_GENERATORA = [
  {
    id: "dok-kreator",
    nazwa: "Kreator: pytania o jednostkę, a dokumenty wypełniają się nazwą, kierownikiem, systemami i dostawcami.",
  },
  {
    id: "dok-eksport",
    nazwa: "Eksport DOCX i XLSX bez konta w chmurze. Dane zostają na komputerze jednostki.",
  },
  {
    id: "dok-macierz",
    nazwa: "Macierz zgodności: wymóg załącznika nr 4, dokument i status.",
  },
  {
    id: "dok-kalendarz",
    nazwa: "Plik kalendarza z terminami szkolenia kierownika i przeglądu SZBI. Wiadomość e-mail tylko wtedy, gdy sam napiszesz.",
  },
  {
    id: "dok-wersje",
    nazwa: "Wersje dokumentów i historia zmian jako ślad przy kontroli.",
  },
  {
    id: "dok-aktualizacje",
    nazwa: "Aktualizacje po zmianach prawa przez 12 miesięcy w cenie licencji. Później jednorazowy pakiet, bez abonamentu.",
  },
  {
    id: "dok-szkolenie-modul",
    nazwa:
      "Coroczne szkolenie pracowników z cyberbezpieczeństwa w programie: krótki moduł do przeczytania, test, zaświadczenie i ewidencja przeszkolonych (dowód na kontrolę, art. 8e).",
  },
];

export const DOPISEK_SZKOLENIA =
  "Art. 8e wymaga udokumentowanego szkolenia kierownika raz w roku kalendarzowym. Szkolenie osób przetwarzających informacje jest w załączniku nr 4 część I punkt 17. Ewidencja i zaświadczenie mają być dowodem dla obu.";

const DOKUMENT = Object.fromEntries(DOKUMENTY_GENERATORA.map((dokument) => [dokument.id, dokument.nazwa]));
DOKUMENT["dok-szkolenie-modul"] = "Moduł szkolenia, test, zaświadczenie i ewidencja przeszkolonych";

export const CHECKLISTA = [
  punkt(1, "Aktywa", "Czy jest inwentaryzacja produktów ICT, usług ICT i procesów ICT służących do przetwarzania informacji?", "dok-aktywa"),
  punkt(2, "Aktywa", "Czy kontrolowane są podstawowe wersje produktów i usług ICT, a tam, gdzie się da, także ich instalacja, w tym na urządzeniach mobilnych?", "dok-aktywa"),
  punkt(3, "Ochrona informacji", "Czy informacje są chronione przed kradzieżą, nieuprawnionym dostępem, uszkodzeniem albo zakłóceniem: ochroną fizyczną, zabezpieczeniem sprzętowym lub programowym, albo udokumentowanymi mechanizmami dostawcy chmury?", "dok-kopie"),
  punkt(4, "Dostęp", "Czy do systemów dopuszczane są tylko osoby z uprawnieniami i czy są środki blokujące dostęp nieautoryzowany?", "dok-dostep"),
  punkt(5, "Dostęp", "Czy uprawnienia są ograniczone do minimum potrzebnego do zadań?", "dok-dostep"),
  punkt(6, "Dostęp", "Czy uprawnienia są cofane bezzwłocznie, a przy przerwie w obowiązkach trwającej co najmniej miesiąc — zawieszane?", "dok-dostep"),
  punkt(7, "Dostęp", "Czy zakres uprawnień zmienia się, gdy zmieniają się zadania?", "dok-dostep"),
  punkt(8, "Dostęp", "Czy są podstawowe zasady bezpiecznej pracy mobilnej i pracy na odległość?", "dok-dostep"),
  punkt(9, "Poczta", "Czy poczta elektroniczna jest kontrolowana z użyciem mechanizmów ustawy o zwalczaniu nadużyć w komunikacji elektronicznej?", "dok-poczta"),
  punkt(10, "Kopie i awaria", "Czy kopie zapasowe są odseparowane logicznie i fizycznie od danych w systemach zadania publicznego?", "dok-kopie"),
  punkt(11, "Kopie i awaria", "Czy kompletność kopii i możliwość odtworzenia danych są testowane?", "dok-kopie"),
  punkt(12, "Kopie i awaria", "Czy procedura na wypadek awarii albo incydentu jest przygotowana i przetestowana?", "dok-incydenty"),
  punkt(13, "Higiena i podatności", "Czy jest oprogramowanie antywirusowe?", "dok-kopie"),
  punkt(14, "Higiena i podatności", "Czy pracownicy i kierownik stosują zasady cyberhigieny?", "dok-szkolenia"),
  punkt(15, "Higiena i podatności", "Czy monitorowany jest cykl życia produktów ICT, częstotliwość wersji i źródła dystrybucji?", "dok-aktywa"),
  punkt(16, "Higiena i podatności", "Czy używane są stabilne wersje bez znanych krytycznych podatności, które istotnie obniżają bezpieczeństwo?", "dok-aktywa"),
  punkt(
    17,
    "Ludzie i incydent",
    "Czy osoby przetwarzające informacje są szkolone: rodzaje cyberzagrożeń, cyberhigiena, reakcja na incydent i skutki naruszenia?",
    "dok-szkolenie-modul",
    "W generatorze: coroczne szkolenie pracowników z cyberbezpieczeństwa w programie, krótki moduł do przeczytania, test, zaświadczenie i ewidencja przeszkolonych. Art. 8e osobno wymaga udokumentować coroczne szkolenie kierownika.",
  ),
  punkt(18, "Ludzie i incydent", "Czy są procedury i zasady działania na wypadek cyberzagrożenia albo incydentu?", "dok-incydenty"),
];

export const RODZAJE_WIELU = [
  { value: "urzad_gminy", label: "Urząd gminy", unit: "urzad_gminy" },
  { value: "ops", label: "OPS / GOPS", unit: "ops" },
  { value: "szkola", label: "Szkoła", unit: "szkola_zespol" },
  { value: "przedszkole", label: "Przedszkole", unit: "szkola_zespol" },
  { value: "biblioteka", label: "Biblioteka", unit: "instytucja_kultury" },
  { value: "kultura", label: "Instytucja kultury", unit: "instytucja_kultury" },
  { value: "spolka_komunalna", label: "Spółka komunalna", unit: "spolka_komunalna" },
];

export function isoZDaty(data) {
  const rok = data.getFullYear();
  const miesiac = String(data.getMonth() + 1).padStart(2, "0");
  const dzien = String(data.getDate()).padStart(2, "0");
  return `${rok}-${miesiac}-${dzien}`;
}

export function dniPomiedzy(odIso, doIso) {
  const od = odczytajDate(odIso);
  const cel = odczytajDate(doIso);
  if (!od || !cel) return null;
  const roznica = Date.UTC(cel.rok, cel.miesiac - 1, cel.dzien) - Date.UTC(od.rok, od.miesiac - 1, od.dzien);
  return Math.round(roznica / 86400000);
}

export function tekstOdliczania(dzisiajIso, celIso = TERMIN_SZBI) {
  const dni = dniPomiedzy(dzisiajIso, celIso);
  if (dni === null) return null;
  if (dni > 1) {
    return { dni, tekst: `Do 3 kwietnia 2027 r. ${odmianaZostalo(dni)} ${dni} ${slowoDni(dni)}.` };
  }
  if (dni === 1) return { dni, tekst: "Do 3 kwietnia 2027 r. został 1 dzień." };
  if (dni === 0) {
    return {
      dni,
      tekst: "Dziś wypada 3 kwietnia 2027 r., termin wdrożenia obowiązków rozdziału 3, w tym SZBI.",
    };
  }
  return {
    dni,
    tekst: "Termin 3 kwietnia 2027 r. minął. Jeżeli przesłanki były spełnione 3 kwietnia 2026 r., obowiązki rozdziału 3 powinny już działać.",
  };
}

export function osCzasu(status) {
  if (status === "ANALIZA" || status === "POZA") return [];
  const kluczowy = status === "KLUCZOWY";
  const kroki = [
    {
      id: "grudzien",
      kiedy: "Grudzień 2026",
      tytul: "Status i odpowiedzialni",
      opis: "Ustal, kto jest podmiotem i kto odpowiada. Kierownik zostaje odpowiedzialny także po powierzeniu obowiązków. Te decyzje nie wymagają zakupu systemu.",
    },
    {
      id: "inwentaryzacja",
      kiedy: "Styczeń–luty 2027",
      tytul: "Inwentaryzacja i analiza ryzyka",
      opis: "Spisz sprzęt, programy z wersjami i usługi używane do zadania publicznego. Na tej liście oprzyj ryzyka.",
    },
    {
      id: "polityki",
      kiedy: "Luty–marzec 2027",
      tytul: "Polityki i procedury",
      opis: kluczowy
        ? "Podmiot kluczowy wdraża pełny SZBI z art. 8 ust. 1. Załącznik nr 4 go nie zastępuje."
        : status === "WAZNY"
          ? "Podmiot ważny publiczny wdraża SZBI z art. 8 ust. 3 i załącznika nr 4, nie pełny art. 8 ust. 1."
          : "Polityki da się spisać, gdy status jest już kluczowy albo ważny.",
    },
    {
      id: "szkolenie",
      kiedy: "Każdy rok kalendarzowy",
      tytul: "Szkolenie kierownika",
      opis: "Art. 8e: kierownik i osoba, której powierzono jego obowiązki, raz w roku kalendarzowym. Udział trzeba udokumentować.",
    },
    {
      id: "kontakt",
      kiedy: "Przed 3 kwietnia 2027",
      tytul: "Osoby kontaktowe",
      opis: kluczowy
        ? "Co najmniej dwie osoby do kontaktu z podmiotami krajowego systemu (art. 9 ust. 1 pkt 1)."
        : "Co najmniej jedna osoba przy podmiocie ważnym publicznym (art. 9 ust. 3). Przy podmiocie kluczowym są dwie.",
    },
    {
      id: "test",
      kiedy: "Przed 3 kwietnia 2027",
      tytul: "Test zgłoszenia incydentu",
      opis: kluczowy
        ? "Sprawdź ścieżkę wczesnego ostrzeżenia w 24 godziny, zgłoszenia w 72 godziny i sprawozdania (art. 11)."
        : "Przy podmiocie ważnym publicznym sprawdź zgłoszenie w 72 godziny. Wczesnego ostrzeżenia art. 12c nie wymaga.",
    },
    {
      id: "przeglad",
      kiedy: "3 kwietnia 2027",
      tytul: "Wdrożenie i przegląd",
      opis: "Do tego dnia wdraża się obowiązki rozdziału 3, jeżeli przesłanki były spełnione 3 kwietnia 2026 r. Przy załączniku nr 4 przegląd SZBI jest co najmniej raz w roku.",
    },
  ];
  if (kluczowy) {
    kroki.push({
      id: "audyt",
      kiedy: "3 kwietnia 2028",
      tytul: "Pierwszy audyt",
      opis: "Podmiot kluczowy robi pierwszy audyt do 3 kwietnia 2028 r., jeżeli przesłanki były spełnione 3 kwietnia 2026 r. Audyt wykonuje niezależny audytor. Generator dokumentów go nie zastępuje.",
    });
  } else if (status == null) {
    kroki.push({
      id: "audyt",
      kiedy: "3 kwietnia 2028",
      tytul: "Audyt tylko przy podmiocie kluczowym",
      opis: "Starostwo, urząd marszałkowski oraz urząd gminy od 50 etatów albo z komórką wody mają pierwszy audyt do 3 kwietnia 2028 r. Podmiot ważny publiczny nie ma audytu co 3 lata. Kary z art. 73 ust. 1–4 oraz z art. 73a–73c można nałożyć od 3 kwietnia 2028 r. Art. 35 nie wymienia kary do 100 mln zł z art. 73 ust. 5.",
    });
  }
  return kroki;
}

export function coToZnaczy(wynik) {
  const status = wynik.status;
  if (status === "KLUCZOWY") {
    return {
      akapit:
        "To pełniejszy reżim niż załącznik nr 4. Jednostka wdraża SZBI oparty na ryzyku, wyznacza co najmniej dwie osoby do kontaktu, zgłasza incydent w schemacie 24 godziny, 72 godziny i sprawozdanie oraz podlega audytowi co najmniej raz na 3 lata. Najbliższy twardy termin wdrożenia rozdziału 3 to 3 kwietnia 2027 r., jeżeli przesłanki były spełnione 3 kwietnia 2026 r. Kary z art. 73 ust. 1–4 i art. 73a–73c wchodzą później, od 3 kwietnia 2028 r.",
      artykuly: /3\.24|lit\. g/.test(wynik.podstawa)
        ? "art. 5 ust. 1 pkt 4 lit. g; załącznik nr 1, sektor zaopatrzenia w wodę; SZBI: art. 8 ust. 1 i ust. 4. FAQ MC 3.24 nie jest aktem wiążącym. Załącznik nr 4 nie zastępuje art. 8 ust. 1."
        : "art. 5 ust. 1 pkt 4 lit. d; załącznik nr 1; SZBI: art. 8 ust. 1 i ust. 4. Załącznik nr 4 jest reżimem podmiotu ważnego publicznego i nie zastępuje art. 8 ust. 1.",
    };
  }
  if (status === "WAZNY") {
    return {
      akapit:
        "To uproszczony reżim podmiotu ważnego publicznego. SZBI ma spełniać 18 wymogów z części I załącznika nr 4 i być przeglądany co najmniej raz w roku. Wystarczy co najmniej jedna osoba do kontaktu. Incydent poważny zgłasza się w 72 godziny, bez wczesnego ostrzeżenia i bez sprawozdania końcowego. Obowiązkowego audytu co 3 lata nie ma. Wdrożenie rozdziału 3: do 3 kwietnia 2027 r., jeżeli przesłanki były spełnione 3 kwietnia 2026 r.",
      artykuly: "art. 5 ust. 2 pkt 8; załącznik nr 2; SZBI: art. 8 ust. 3 i załącznik nr 4.",
    };
  }
  if (status === "ANALIZA") {
    return {
      akapit:
        "Kalkulator nie nadaje statusu i nie dokleja listy obowiązków. Zaznaczenie wody, ścieków, odpadów albo ciepła nie rozstrzyga, czy działalność jest istotną częścią albo podstawową działalnością i jaka jest wielkość na dzień sprawozdania finansowego. Dopiero po tej analizie wiadomo, czy obowiązuje art. 8 ust. 1, załącznik nr 4, czy inny przepis.",
      artykuly: "art. 5 ust. 1 pkt 1, ust. 2 pkt 1 i ust. 5; wyłączenia załącznika nr 1. FAQ 3.24 rozstrzyga tylko urząd gminy z komórką wody.",
    };
  }
  if (wynik.powod === "niesamorzadowa") {
    return {
      akapit:
        "Ten kalkulator obejmuje jednostki samorządowe. Szkoła niepubliczna albo inny podmiot spoza tego kręgu nie dostaje tu harmonogramu. Jeżeli jednak spełnia kryteria art. 5 albo załączników nr 1–2, status trzeba ustalić osobno.",
      artykuly: "art. 5; załączniki nr 1 i 2.",
    };
  }
  return {
    akapit:
      "Przy odpowiedzi, że jednostka nie realizuje zadania publicznego w systemach informacyjnych, kalkulator nie przypisuje obowiązków. Taki wynik jest zwykle mało prawdopodobny. Jeśli jest e-dziennik, księgowość, BIP albo ePUAP, wróć do pytania i zaznacz „tak”.",
    artykuly: "art. 5 ust. 2 pkt 8; art. 16d.",
  };
}

export function najblizszeObowiazki(wynik) {
  if (!wynik.zakres) return [];
  const kluczowy = wynik.zakres.szbi === "art8";
  return [
    {
      tytul: "Odpowiedzialność kierownika",
      opis: "Kierownik odpowiada za obowiązki także wtedy, gdy powierzył je innej osobie (art. 8c i art. 8d). To decyzja, nie zakup.",
    },
    {
      tytul: "SZBI do 3 kwietnia 2027 r.",
      opis: kluczowy
        ? "Wdrożyć pełny SZBI z art. 8 ust. 1, jeżeli przesłanki były spełnione 3 kwietnia 2026 r."
        : "Wdrożyć SZBI z art. 8 ust. 3 i załącznika nr 4, jeżeli przesłanki były spełnione 3 kwietnia 2026 r.",
    },
    {
      tytul: "Osoby do kontaktu",
      opis: kluczowy
        ? "Wyznaczyć co najmniej dwie osoby do kontaktu (art. 9 ust. 1 pkt 1)."
        : "Wyznaczyć co najmniej jedną osobę do kontaktu (art. 9 ust. 3).",
    },
    {
      tytul: "Zgłaszanie incydentów",
      opis: kluczowy
        ? "Przygotować wczesne ostrzeżenie w 24 godziny, zgłoszenie w 72 godziny i sprawozdanie (art. 11). Sam obowiązek rozdziału 3 wdraża się do 3 kwietnia 2027 r."
        : "Przygotować zgłoszenie incydentu poważnego w 72 godziny, bez wczesnego ostrzeżenia (art. 12c). Wdrożenie do 3 kwietnia 2027 r.",
    },
    {
      tytul: "Szkolenie kierownika",
      opis: "Raz w tym roku kalendarzowym i w każdym następnym. Udział trzeba udokumentować (art. 8e).",
    },
  ];
}

export function ocenGotowosc(odpowiedzi) {
  const mapa = odpowiedzi || {};
  let punkty = 0;
  let uzupelnione = 0;
  const braki = [];
  for (const pozycja of CHECKLISTA) {
    const ocena = mapa[String(pozycja.nr)];
    if (ocena === "tak") {
      punkty += 1;
      uzupelnione += 1;
    } else if (ocena === "czesciowo") {
      punkty += 0.5;
      uzupelnione += 1;
      braki.push(pozycja);
    } else if (ocena === "nie") {
      uzupelnione += 1;
      braki.push(pozycja);
    } else {
      braki.push(pozycja);
    }
  }
  return {
    procent: Math.round((punkty / CHECKLISTA.length) * 100),
    punkty,
    uzupelnione,
    braki,
  };
}

export function sprawdzPozycjeGminy(pozycja) {
  const zrodlo = pozycja || {};
  const rodzaj = RODZAJE_WIELU.find((item) => item.value === zrodlo.rodzaj);
  if (!rodzaj) return { ok: false, blad: "Wybierz rodzaj jednostki." };
  const nazwa = String(zrodlo.nazwa ?? "").trim();
  if (!nazwa) return { ok: false, blad: "Podaj nazwę jednostki." };
  if (nazwa.length > 160) return { ok: false, blad: "Skróć nazwę jednostki." };

  let etaty;
  let woda = false;
  let sektor = false;
  let ict = true;
  if (zrodlo.rodzaj === "urzad_gminy") {
    const parsed = parsujEtaty(zrodlo.etaty);
    if (!parsed.ok) return parsed;
    etaty = parsed.value;
    if (etaty < 50) {
      if (zrodlo.woda !== true && zrodlo.woda !== false) {
        return {
          ok: false,
          blad: "Przy urzędzie poniżej 50 etatów wskaż, czy działa komórka dostarczająca wodę.",
        };
      }
      woda = zrodlo.woda === true;
    }
  } else {
    if (zrodlo.sektor !== true && zrodlo.sektor !== false) {
      return { ok: false, blad: "Wskaż, czy jednostka świadczy wodę, ścieki, odpady albo ciepło." };
    }
    if (zrodlo.ict !== true && zrodlo.ict !== false) {
      return {
        ok: false,
        blad: "Wskaż, czy jednostka realizuje zadanie publiczne w systemach informacyjnych.",
      };
    }
    sektor = zrodlo.sektor === true;
    ict = zrodlo.ict === true;
    if (zrodlo.etaty !== undefined && zrodlo.etaty !== null && String(zrodlo.etaty).trim() !== "") {
      const parsed = parsujEtaty(zrodlo.etaty);
      if (!parsed.ok) return { ok: false, blad: parsed.blad };
      etaty = parsed.value;
    }
  }

  return {
    ok: true,
    value: { nazwa, rodzaj: zrodlo.rodzaj, etaty, woda, sektor, ict },
  };
}

export function podsumujGmine(pozycje) {
  const wiersze = (pozycje || []).map((pozycja, indeks) => ocenWiersz(pozycja, indeks));
  const suma = (pole) => wiersze.reduce((acc, wiersz) => acc + wiersz[pole], 0);
  return {
    wiersze,
    ileSzbi: suma("szbi"),
    liczbaKontaktowych: suma("osobyKontaktowe"),
    liczbaSzkolen: suma("szkolenieKierownika"),
    liczbaKluczowych: wiersze.filter((wiersz) => wiersz.status === "KLUCZOWY").length,
    liczbaWaznych: wiersze.filter((wiersz) => wiersz.status === "WAZNY").length,
    liczbaAnaliz: wiersze.filter((wiersz) => wiersz.status === "ANALIZA").length,
    liczbaPoza: wiersze.filter((wiersz) => wiersz.status === "POZA").length,
  };
}

export function cenaDlaLiczby(ileSzbi) {
  if (!Number.isFinite(ileSzbi) || ileSzbi < 1) return null;
  if (ileSzbi === 1) return CENY[0];
  if (ileSzbi <= 5) return CENY[1];
  if (ileSzbi <= 15) return CENY[2];
  return {
    id: "ponad",
    zakres: "Powyżej 15 jednostek z obowiązkiem SZBI",
    cena: "napisz — widełki są policzone do 15 jednostek",
  };
}

export function rekomendujObsluge(odp) {
  const wspolna = trojstan(odp.wspolna);
  const porozumienie = trojstan(odp.porozumienie);
  const samodzielnie = trojstan(odp.samodzielnie);
  const przypomnienie =
    "Odpowiedzialność kierownika zostaje przy kierowniku jednostki, także wtedy, gdy obowiązki wykonuje jednostka wyznaczona albo druga strona porozumienia (art. 8c).";
  const oPorozumieniu =
    porozumienie === "tak"
      ? "Porozumienie administracyjne obowiązujące 3 kwietnia 2026 r. zachowuje moc do wyznaczenia jednostki obsługującej, nie dłużej niż do 3 kwietnia 2028 r. (art. 43 ustawy nowelizującej)."
      : null;

  if (samodzielnie === "tak") {
    return {
      wariant: "osobno",
      tytul: "Każda jednostka prowadzi obowiązki sama",
      opis: "To dopuszczalna droga. Każdy podmiot i tak ma własny status, własne osoby do kontaktu i własne zgłoszenia incydentów. Wspólna obsługa nie jest obowiązkowa.",
      przypomnienie,
      porozumienie: oPorozumieniu,
    };
  }
  if (wspolna === "tak") {
    return {
      wariant: "wyznaczona",
      tytul: "Jednostka wyznaczona może przejąć obsługę",
      opis: "Urząd albo centrum usług wspólnych może zapewnić wspólną obsługę obowiązków (art. 16e ust. 5 i 6). Jednostka wyznaczona realizuje zadania, wskazuje osobę kontaktową i zgłasza incydenty w imieniu obsługiwanych. Przy podmiocie ważnym publicznym zostaje zgłoszenie w 72 godziny. Art. 12c nie przywraca wczesnego ostrzeżenia ani sprawozdań.",
      przypomnienie,
      porozumienie: oPorozumieniu,
    };
  }
  if (wspolna === "nie" && samodzielnie === "nie") {
    return {
      wariant: "porozumienie",
      tytul: "Zostaje porozumienie z inną jednostką albo obsługa u siebie",
      opis: "Jeżeli własna jednostka nie przejmie obsługi, obowiązki można powierzyć porozumieniem innej jednostce samorządu terytorialnego (art. 16f). Bez takiego porozumienia każda jednostka prowadzi je sama.",
      przypomnienie,
      porozumienie: oPorozumieniu,
    };
  }
  return {
    wariant: "ustal",
    tytul: "Najpierw ustal, kto ma prowadzić obsługę",
    opis: "Sprawdź, czy urząd albo centrum usług wspólnych może być jednostką wyznaczoną. Dopóki nie ma decyzji, każda jednostka pilnuje własnego statusu i terminu 3 kwietnia 2027 r. Porozumienia sprzed nowelizacji działają najdłużej do 3 kwietnia 2028 r. (art. 43).",
    przypomnienie,
    porozumienie: oPorozumieniu,
  };
}

export function raportDlaKierownika(wynik, gotowosc, odliczanie) {
  const objety = Boolean(wynik.zakres);
  return {
    etykieta: wynik.etykieta,
    podstawa: wynik.podstawa,
    zdanie: wynik.zdanie,
    odliczanie: odliczanie ? odliczanie.tekst : "",
    gotowosc: objety && gotowosc ? gotowosc.procent : null,
    luki: objety && gotowosc ? gotowosc.braki.map((brak) => brak.pytanie) : [],
    harmonogram: osCzasu(wynik.status).slice(0, 4),
    cena: objety
      ? "Planowana cena licencji jednorazowej za jedną jednostkę: 1 490–1 990 zł netto. To cena dokumentów i planu, nie usługi z audytem i szkoleniami."
      : "Ceny generatora mają sens dopiero po ustaleniu statusu.",
    ryzyko: objety
      ? "Kary z art. 73 ust. 1–4 oraz z art. 73a–73c można nałożyć od 3 kwietnia 2028 r. Art. 35 nie wymienia kary do 100 mln zł z art. 73 ust. 5. Kierownik podmiotu publicznego: do 100% wynagrodzenia liczonego jak ekwiwalent za urlop, a do 300%, gdy podmiot podlega ustawie także z innego sektora (art. 73a ust. 4 i 5)."
      : "Bez ustalonego statusu nie liczę ryzyka kary. Przepisy o karach dotyczą podmiotu kluczowego albo ważnego.",
  };
}

function ocenWiersz(pozycja, indeks) {
  const rodzaj = RODZAJE_WIELU.find((item) => item.value === pozycja.rodzaj);
  const ocena = ocen({
    unit: rodzaj.unit,
    etaty: pozycja.etaty,
    woda: pozycja.woda === true,
    sektorKomunalny: pozycja.rodzaj === "urzad_gminy" ? false : pozycja.sektor === true,
    zadaniePubliczneIct: pozycja.rodzaj === "urzad_gminy" ? true : pozycja.ict !== false,
  });
  const objety = ocena.status === "KLUCZOWY" || ocena.status === "WAZNY";
  const uwagi = [];
  if (pozycja.rodzaj === "szkola" && ocena.status === "WAZNY") {
    uwagi.push("Zespół szkół dodaj jako jedną pozycję. Szkołę, która jest osobną jednostką budżetową, dodaj osobno.");
  }
  if (pozycja.rodzaj === "urzad_gminy" && pozycja.woda && (pozycja.etaty ?? 0) < 50) {
    uwagi.push("Komórka wody: podmiot kluczowy według FAQ MC 3.24. Samo FAQ nie jest aktem wiążącym.");
  }
  if (ocena.status === "ANALIZA") uwagi.push("Tej jednostki nie wliczam do liczby SZBI.");
  if (ocena.status === "POZA") uwagi.push("Sprawdź, czy jednak nie ma systemu do zadania publicznego.");
  return {
    indeks,
    nazwa: pozycja.nazwa,
    rodzaj: pozycja.rodzaj,
    rodzajEtykieta: rodzaj.label,
    etaty: pozycja.etaty,
    status: ocena.status,
    etykieta: etykietaWiersza(ocena.status, pozycja),
    podstawa: ocena.podstawa,
    osobyKontaktowe: ocena.status === "KLUCZOWY" ? 2 : ocena.status === "WAZNY" ? 1 : 0,
    szkolenieKierownika: objety ? 1 : 0,
    szbi: objety ? 1 : 0,
    uwagi,
  };
}

function etykietaWiersza(status, pozycja) {
  if (status === "KLUCZOWY") return "Podmiot kluczowy";
  if (status === "WAZNY") return "Podmiot ważny publiczny";
  if (status === "ANALIZA") return "Wymaga indywidualnej analizy";
  if (pozycja.ict === false) return "Poza zakresem (mało prawdopodobne)";
  return "Poza zakresem";
}

function punkt(nr, grupa, pytanie, dokumentId, dopisek) {
  return {
    nr,
    grupa,
    pytanie,
    dokumentId,
    dokumentNazwa: DOKUMENT[dokumentId],
    dopisek: dopisek || "",
  };
}

function trojstan(value) {
  return value === "tak" || value === "nie" || value === "nie_wiem" ? value : undefined;
}

function odmianaZostalo(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "zostały";
  return "zostało";
}

function slowoDni(n) {
  return Math.abs(n) === 1 ? "dzień" : "dni";
}

function odczytajDate(iso) {
  if (typeof iso !== "string") return null;
  const trafienie = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!trafienie) return null;
  const rok = Number(trafienie[1]);
  const miesiac = Number(trafienie[2]);
  const dzien = Number(trafienie[3]);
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
