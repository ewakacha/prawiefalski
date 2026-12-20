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

function panel(guzik, zawartosc, otwarty, zamkniety) {
  guzik.onclick = () => {
    const pokaz = zawartosc.hidden;
    zawartosc.hidden = !pokaz;
    guzik.textContent = pokaz ? otwarty : zamkniety;
    guzik.setAttribute("aria-expanded", String(pokaz));
    if (pokaz) zawartosc.scrollIntoView({ block: "start", behavior: "smooth" });
    else $("tresc").scrollTo({ top: 0, behavior: "smooth" });
  };
}

// Słownik obrazków: można tu dopisywać kolejne znaczniki i ich adresy.
const obrazkiCzytanki = {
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
  $("ilustracja").src = dane.obraz;
  $("ilustracja").alt = dane.opis;
  // Opcjonalny układ do czytanek złożonych głównie z obrazków.
  $("tekst").classList.toggle("uklad-obrazkowy", dane.uklad === "obrazkowy");
  pokazCzytanke($("tekst"), dane.tekst);



  panel($("pokaz-tekst"), $("tekst"), "Schowaj tekst", "Pokaż tekst");
  panel($("pokaz-cwiczenia"), $("cwiczenia"), "Schowaj zabawy", "Zabawy i ćwiczenia ⌄");

  // Jeden odtwarzacz. Ponowne dotknięcie zatrzymuje nagranie.
  const audio = $("audio");
  let aktywny = null;
  let napis = "";
  function zatrzymaj() {
    audio.pause();
    audio.currentTime = 0;
    if (aktywny) aktywny.textContent = napis;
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
      audio.src = src;
      guzik.textContent = "■ Stop";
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

  for (const cw of dane.cwiczenia || []) {
    const link = document.createElement("a");
    link.className = "guzik";
    link.href = adres(cw.do);
    link.textContent = cw.nazwa;
    $("cwiczenia").append(link);
  }
  if (typeof puleGlosek !== "undefined" && puleGlosek[id]?.length) {
    const link = document.createElement("a");
    link.className = "guzik";
    link.href = "gloski.html?litera=" + encodeURIComponent(id);
    link.textContent = "Gdzie słyszysz głoskę?";
    $("cwiczenia").append(link);
  }
  if (!$("cwiczenia").children.length) $("cwiczenia").textContent = "Zabawy jeszcze powstają.";
}
uruchom();

