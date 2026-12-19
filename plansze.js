// Tutaj mieszkają dane wszystkich literek i ich podplansz.
const kolejnosc = ["K", "L", "I"];

const plansze = {
  L: {
    nazwa: "L l",
    obraz: "l.png",
    opis: "Tomek z rakietką, lotka, lama Lotka i kubek kakao.",
    tekst: `To lotka.
Ta lotka lata.
A to kto?
To Lotka.
Lotka to lama Tomka.
O! Ta lama ma kakao!`,
    czytanka: "", // Wklej tutaj adres MP3 czytanego tekstu.
    piosenka: "", // Wklej tutaj adres MP3 piosenki.

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  }

  // Tu później można dopisać K, I, L1 itd.
};
