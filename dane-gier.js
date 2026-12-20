// Wspólny magazyn kart dla wszystkich zabaw.
// Nowe karty: pliki webp w repozytorium prawiefalski_gry, np. kot.webp.
// Możesz też dopisać adres MP3 w dzwiekiKart (jeśli go nie ma, czyta telefon).
const magazynKart = "https://raw.githubusercontent.com/ewakacha/prawiefalski_gry/main/";
const stareObrazki = "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/";

const dzwiekiKart = {
  // "kot": "https://.../kot.mp3",
};

// Zapasowe ilustracje na czas urządzania magazynu kart.
const kartyZapasowe = {
  "kot": "mobilne/kot.png",
  "koń": "mobilne/kon.png",
  "kometa": "mobilne/kometa.png",
  "bajka": "mobilne/bajka.png",
  "cielątko": "mobilne/cielatko.png",
  "piosenka": "mobilne/piosenka.png",
  "rak": "rak.png",
  "byk": "mobilne/byk.png",
  "pająk": "pajak.png",
};

// GŁOSKI – dopisuj wiersze z dowolnymi kartami.
// gdzie: "początek", "środek" albo "koniec" (tylko jedna pozycja).
// Znak w nawiasie to jednocześnie nazwa karty i czytany wyraz.
// Nazwy plików: małe litery, polskie znaki bez ogonków, np. pajak.webp.
// Jeśli potrzeba innej nazwy karty lub zapisu, dopisz karta: "nazwa", napis: "wyraz".

const puleGlosek = {
  /* szablon
  O: [
     { wyraz: "[xxxx]", gdzie: "początek" },
     { wyraz: "[xxxx]", gdzie: "środek" },
     { wyraz: "[xxxx]", gdzie: "koniec" },
   ],
   */

A: [
     { wyraz: "[dywan]", gdzie: "środek" },
   { wyraz: "[kangur]", gdzie: "środek" },
   { wyraz: "[korale]", gdzie: "środek" },
   { wyraz: "[mak]", gdzie: "środek" },
   { wyraz: "[maki]", gdzie: "środek" },
   { wyraz: "[medal]", gdzie: "środek" },
   { wyraz: "[pająk]", gdzie: "środek" },
   { wyraz: "[rak]", gdzie: "środek" },
   { wyraz: "[woda]", gdzie: "koniec" },
   { wyraz: "[poduszka]", gdzie: "koniec" },
  { wyraz: "[piosenka]", gdzie: "koniec" },
  { wyraz: "[dynia]", gdzie: "koniec" },
  { wyraz: "[kometa]", gdzie: "koniec" },
     { wyraz: "[deska]", gdzie: "koniec" },
   ],

  
  D: [
    { wyraz: "[delfin]", gdzie: "początek" },
    { wyraz: "[deska]", gdzie: "początek" },
    { wyraz: "[dom]", gdzie: "początek" },
    { wyraz: "[drabina]", gdzie: "początek" },
    { wyraz: "[dynia]", gdzie: "początek" },
    { wyraz: "[dywan]", gdzie: "początek" },
    { wyraz: "[lody]", gdzie: "środek" },
    { wyraz: "[medal]", gdzie: "środek" },
    { wyraz: "[mydło]", gdzie: "środek" },
    { wyraz: "[poduszka]", gdzie: "środek" },
    { wyraz: "[pudełko]", gdzie: "środek" },
    { wyraz: "[woda]", gdzie: "środek" },
  ],
  
  K: [
    { wyraz: "[kufer]", gdzie: "początek" },
    { wyraz: "[książka]", gdzie: "początek" },
    { wyraz: "[kilim]", gdzie: "początek" },
    { wyraz: "[koala]", gdzie: "początek" },
    { wyraz: "[kangur]", gdzie: "początek" },
    { wyraz: "[kot]", gdzie: "początek" },
    { wyraz: "[koń]", gdzie: "początek" },
    { wyraz: "[kometa]", gdzie: "początek" },
    { wyraz: "[tukan]", gdzie: "środek" },
    { wyraz: "[mleko]", gdzie: "środek" },
    { wyraz: "[motki]", gdzie: "środek" },
    { wyraz: "[maki]", gdzie: "środek" },
    { wyraz: "[bajka]", gdzie: "środek" },
    { wyraz: "[cielątko]", gdzie: "środek" },
    { wyraz: "[piosenka]", gdzie: "środek" },
    { wyraz: "[rak]", gdzie: "koniec" },
    { wyraz: "[byk]", gdzie: "koniec" },
    { wyraz: "[pająk]", gdzie: "koniec" },
    { wyraz: "[guzik]", gdzie: "koniec" },
    { wyraz: "[mak]", gdzie: "koniec" },

  ],

//uwaga! wąs  
};

function nazwaKarty(wyraz) {
  return String(wyraz).replace(/^\[|\]$/g, "").trim();
}

function plikKarty(nazwa) {
  return nazwa.toLocaleLowerCase("pl").replace(/ł/g, "l")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-") + ".webp";
}

function pobierzKarte(nazwa) {
  return magazynKart + encodeURIComponent(plikKarty(nazwa));
}
