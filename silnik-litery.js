// Wybieramy planszę z adresu, np. litera.html?litera=L.
const id = new URLSearchParams(location.search).get("litera") || "L";
const dane = plansze[id];
const $ = id => document.getElementById(id);
const adres = nazwa => "litera.html?litera=" + encodeURIComponent(nazwa);

function przygotujStrzalke(element, nazwa, znak) {
  element.textContent = nazwa ? znak === "‹" ? znak + " " + nazwa : nazwa + " " + znak : znak;
  if (nazwa && plansze[nazwa]) {
    element.href = adres(nazwa);
    element.removeAttribute("aria-disabled");
  } else {
    element.setAttribute("aria-disabled", "true");
  }
}

// Tekst i zabawy są dwoma osobnymi panelami: otwieramy tylko jeden.
function panele() {
  const opcje = [
    { guzik: $("pokaz-tekst"), zawartosc: $("tekst"), otwarty: "Schowaj tekst", zamkniety: "Pokaż tekst" },
    { guzik: $("pokaz-cwiczenia"), zawartosc: $("cwiczenia"), otwarty: "Schowaj zabawy", zamkniety: "Zabawy i ćwiczenia ⌄" },
  ];
  function ustaw(panel, pokaz) {
    panel.zawartosc.hidden = !pokaz;
    const nazwa = pokaz ? panel.otwarty : panel.zamkniety;
    if (panel.guzik.id === "pokaz-tekst") {
      panel.guzik.textContent = pokaz ? "×" : "📖";
      panel.guzik.title = nazwa;
      panel.guzik.setAttribute("aria-label", nazwa);
    } else {
      panel.guzik.textContent = nazwa;
    }
    panel.guzik.setAttribute("aria-expanded", String(pokaz));
  }
  for (const panel of opcje) {
    panel.guzik.onclick = () => {
      const pokaz = panel.zawartosc.hidden;
      for (const inny of opcje) ustaw(inny, inny === panel && pokaz);
      if (pokaz) panel.zawartosc.scrollIntoView({ block: "start", behavior: "smooth" });
      else $("tresc").scrollTo({ top: 0, behavior: "smooth" });
    };
  }
}

// Symbol widoczny dla dziecka, nazwa dla czytnika ekranu i po najechaniu.
function kafelekZabawy(href, nazwa, symbol, gloski = false) {
  const link = document.createElement("a");
  link.className = "guzik kafelek-zabawy";
  link.href = href;
  link.setAttribute("aria-label", nazwa);
  link.title = nazwa;
  const obrazek = gloski ? "symbol-sluchanie.webp" : (symbol && /\.(?:png|webp|jpg|svg)$/i.test(symbol) ? symbol : null);
  const znak = document.createElement(obrazek ? "img" : "span");
  znak.className = "symbol-zabawy";
  znak.setAttribute("aria-hidden", "true");
  if (obrazek) { znak.src = obrazek; znak.alt = ""; }
  else znak.textContent = symbol || "◇";
  link.append(znak);
  if (gloski) {
    const kropki = document.createElement("span");
    kropki.className = "symbol-glosek";
    kropki.setAttribute("aria-hidden", "true");
    kropki.textContent = "● ● ●";
    link.append(kropki);
  }
  $("cwiczenia").append(link);
}

// Słownik obrazków: można tu dopisywać kolejne znaczniki i ich adresy.
const obrazkiCzytanki = {
  "drzwi": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/drzwi.png",
  "samolot": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/samolot.png",
  "auto": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/auto.png",
  "statek": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/statek.png",
  "korale": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/korale.png",
  "ślimak": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/slimak.png",
  "rak": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/rak.png",
  "pająk": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/pajak.png",
  "trawa": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/trawa.png",
  "krety": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/krety.png",
  "nuty": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/nuty.png",
  "flety": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/flety.png",
  "teleskop": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/teleskop.png",
  "planety": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/planety.png",
  "skarbonka": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/skarbonka.png",
  "monety": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/monety.png",
  "koń": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/kon.png",
  "źrebak": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/zrebak.png",
  "pies": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/pies.png",
  "szczeniak": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/szczeniak.png",
  "kogut": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/kogut.png",
  "pisklę": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/piskle.png",
  "kot": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/kot.png",
  "kociątko": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/kociatko.png",
  "kaczor": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/kaczor.png",
  "kaczątko": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/kaczatko.png",
  "baran": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/baran.png",
  "jagnię": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/jagnie.png",
  "byk": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/byk.png",
  "cielątko": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/cielatko.png",
  "prosiak": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/prosiak.png",
  "prosiątko": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/prosiatko.png",
  "książka": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/ksiazka.png",
  "świat": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/swiat.png",
  "sen": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/sen.png",
  "kometa": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/kometa.png",
  "piosenka": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/piosenka.png",
  "mewy": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/mewy.png",
  "zagadka": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/zagadka.png",
  "drzewa": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/drzewa.png",
  "bajka": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/bajka.png",
  "zima": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/zima.png",
  "film": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/film.png",
  "olbrzym": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/olbrzym.png",
  "marzenia": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/marzenia.png",
  "góry": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/gory.png",
  "rozmowa": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/rozmowa.png",
  "chmury": "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/mobilne/chmury.png",
};

// Znaczniki w nawiasach kwadratowych zamieniają się na plamki lub obrazki.
function pokazCzytanke(miejsce, tekst) {
  miejsce.textContent = "";
  const czesci = String(tekst || "").split(/(\[[^\]\n]+\])/g);
  for (const czesc of czesci) {
    const nazwa = czesc.slice(1, -1);
    if (czesc === "[czerwony]" || czesc === "[niebieski]") {
      const plamka = document.createElement("span");
      plamka.className = "plamka " + nazwa;
      plamka.setAttribute("role", "img");
      plamka.setAttribute("aria-label", nazwa);
      miejsce.append(plamka);
    } else if (czesc === "[" + nazwa + "]" && Object.prototype.hasOwnProperty.call(obrazkiCzytanki, nazwa)) {
      const obrazek = document.createElement("img");
      obrazek.className = "obrazek-w-tekscie";
      obrazek.src = obrazkiCzytanki[nazwa];
      obrazek.alt = nazwa;
      miejsce.append(obrazek);
    } else {
      miejsce.append(document.createTextNode(czesc));
    }
  }
}

// Falskostrona to osobny układ, używany tylko przez plansze z uklad: "falski".
function pokazFalskostronke(dane) {
  const baza = "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/";
  const zasob = plik => /^https?:\/\//i.test(plik) ? plik : baza + encodeURIComponent(plik);
  const audio = $("audio");
  let aktywny = null;
  let proba = 0;
  function zatrzymaj() {
    proba++;
    audio.pause();
    audio.currentTime = 0;
    aktywny?.classList.remove("odtwarzany");
    aktywny = null;
  }
  audio.addEventListener("ended", zatrzymaj);
  audio.addEventListener("error", zatrzymaj);

  function dzwiekPoDotknieciu(guzik, plik) {
    if (!plik) { guzik.disabled = true; return; }
    guzik.addEventListener("click", async () => {
      if (aktywny === guzik) { zatrzymaj(); return; }
      zatrzymaj();
      aktywny = guzik;
      guzik.classList.add("odtwarzany");
      audio.src = zasob(plik);
      const numer = proba;
      try { await audio.play(); }
      catch { if (numer === proba) zatrzymaj(); }
    });
  }

  function sekcja(klasa) {
    const el = document.createElement("div");
    el.className = klasa;
    return el;
  }

  function linijka() {
    const el = document.createElement("img");
    el.className = "falski-linijka";
    el.src = zasob("linijka.webp");
    el.alt = "";
    return el;
  }

  const kartka = document.createElement("section");
  kartka.className = "falski-kartka";

  const obraz = document.createElement("img");
  obraz.className = "falski-ilustracja";
  obraz.src = zasob(dane.obraz);
  obraz.alt = dane.opis || "";
  kartka.append(obraz);

  for (const [klasa, lista] of [
    ["falski-zdania", dane.zdania],
    ["falski-wyrazy", dane.wyrazy],
  ]) {
    if (!lista?.length) continue;
    if (klasa === "falski-wyrazy") kartka.append(linijka());
    const pole = sekcja(klasa);
    for (const wpis of lista) {
      const guzik = document.createElement("button");
      guzik.type = "button";
      guzik.className = "falski-klik";
      guzik.textContent = wpis.tekst;
      dzwiekPoDotknieciu(guzik, wpis.dzwiek);
      pole.append(guzik);
    }
    kartka.append(pole);
  }

  if (dane.obrazki?.length) {
    kartka.append(linijka());
    const pole = sekcja("falski-obrazki");
    for (const wpis of dane.obrazki) {
      const guzik = document.createElement("button");
      guzik.type = "button";
      guzik.className = "falski-klik";
      guzik.setAttribute("aria-label", wpis.nazwa);
      const img = document.createElement("img");
      img.src = zasob(wpis.obraz);
      img.alt = "";
      guzik.append(img);
      dzwiekPoDotknieciu(guzik, wpis.dzwiek);
      pole.append(guzik);
    }
    kartka.append(pole);
  }

  document.body.classList.add("widok-falski");
  $("tresc").replaceChildren(kartka);
}

function uruchom() {
  // Podplansza A2, E3, SZ1 itp. wraca do własnej literki.
  const poz = kolejnosc.indexOf(id);
  if (poz >= 0) {
    przygotujStrzalke($("poprzednia"), kolejnosc[poz - 1], "‹");
    przygotujStrzalke($("nastepna"), kolejnosc[poz + 1], "›");
  } else {
    const rodzic = dane?.rodzic || id.replace(/\d+$/, "");
    const powrot = $("poprzednia");
    przygotujStrzalke(powrot, rodzic !== id ? rodzic : null, "‹");
    powrot.setAttribute("aria-label", "Powrót do literki " + rodzic);
    $("nastepna").classList.add("pusta-strzalka");
    $("nastepna").setAttribute("aria-hidden", "true");
  }

  if (!dane) {
    $("litera").textContent = id;
    $("tresc").textContent = "Ta plansza jeszcze powstaje.";
    return;
  }
  $("litera").textContent = dane.nazwa;
  if (dane.uklad === "falski") {
    pokazFalskostronke(dane);
    return;
  }
  $("ilustracja").src = dane.obraz;
  $("ilustracja").alt = dane.opis;
  // Opcjonalny układ do czytanek złożonych głównie z obrazków.
  $("tekst").classList.toggle("uklad-obrazkowy", dane.uklad === "obrazkowy");
  pokazCzytanke($("tekst"), dane.tekst);



  panele();

  // Falskostronka jest odnajdywana po układzie i rodzicu, niezależnie od iskierek.
  const rodzic = dane.rodzic || id.replace(/\d+$/, "");
  const falskostronka = Object.keys(plansze).find(nazwa =>
    plansze[nazwa].uklad === "falski" && plansze[nazwa].rodzic === rodzic
  );
  if (falskostronka) {
    const skrot = $("skrot-falski");
    skrot.href = adres(falskostronka);
    skrot.hidden = false;
  }

  // Jeden odtwarzacz. Ponowne dotknięcie zatrzymuje nagranie.
  const audio = $("audio");
  let aktywny = null;
  let napis = "";
  let etykieta = "";
  function zatrzymaj() {
    audio.pause();
    audio.currentTime = 0;
    if (aktywny) {
      aktywny.textContent = napis;
      aktywny.title = etykieta;
      aktywny.setAttribute("aria-label", etykieta);
      aktywny.classList.remove("odtwarzany");
    }
    aktywny = null;
  }
  function podepnijDzwiek(guzik, src) {
    if (!src) return;
    guzik.disabled = false;
    guzik.onclick = async () => {
      if (aktywny === guzik) { zatrzymaj(); return; }
      zatrzymaj();
      aktywny = guzik;
      napis = guzik.textContent;
      etykieta = guzik.getAttribute("aria-label");
      audio.src = src;
      guzik.textContent = "■";
      guzik.title = "Zatrzymaj nagranie";
      guzik.setAttribute("aria-label", "Zatrzymaj nagranie");
      guzik.classList.add("odtwarzany");
      try { await audio.play(); }
      catch { zatrzymaj(); }
    };
  }
  podepnijDzwiek($("czytaj"), dane.czytanka);
  podepnijDzwiek($("spiewaj"), dane.piosenka);
  audio.addEventListener("ended", zatrzymaj);

  // Dawne motylki pozostają w danych; teraz pokazują się jako iskierki.
  for (const [i, motyl] of (dane.motylki || []).entries()) {
    const link = document.createElement("a");
    link.className = "motylek magia";
    link.style.left = motyl.x + "%";
    link.style.top = motyl.y + "%";
    link.style.setProperty("--opoznienie", (i % 5) * .65 + "s");
    link.href = adres(motyl.do);
    link.setAttribute("aria-label", motyl.opis || "Odkryj czytankę");
    for (let j = 0; j < 3; j++) {
      const iskra = document.createElement("span");
      iskra.className = "iskierka";
      iskra.setAttribute("aria-hidden", "true");
      iskra.textContent = "✦";
      link.append(iskra);
    }
    $("motylki").append(link);
  }

  // Własne kafelki można opisać w plansze.js, np.
  // { nazwa: "Znajdź lotkę", symbol: "symbol-szukanie.webp", do: "L1" }
  for (const cw of dane.cwiczenia || []) {
    kafelekZabawy(adres(cw.do), cw.nazwa || "Zabawa", cw.symbol || "◇");
  }
  if (typeof puleGlosek !== "undefined" && puleGlosek[id]?.length) {
    kafelekZabawy("gloski.html?litera=" + encodeURIComponent(id),
      "Gdzie słyszysz głoskę?", "symbol-sluchanie.webp", true);
  }
  if (!$("cwiczenia").children.length) {
    const napis = document.createElement("p");
    napis.className = "brak-zabaw";
    napis.textContent = "Zabawy jeszcze powstają.";
    $("cwiczenia").append(napis);
  }
}
uruchom();

