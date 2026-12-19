// Tutaj mieszkają dane wszystkich literek i ich podplansz.
const kolejnosc = ["O","T","A","M","K","L","I","E","D"];

const plansze = {

O: {
    nazwa: "O o",
    obraz: "o.png",
    uklad: "obrazkowy",
    opis: "olbrzym",
    tekst: `O!
     [książka]   o   [świat],
     [sen]   o   [kometa],
     [piosenka]   o   [mewy],
     [zagadka]   o   [drzewa].

           O!
     [bajka]   o   [zima],
     [film]   o   [olbrzym],
     [marzenia]   o   [góry],
     [rozmowa]   o   [chmury].`,
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/O1_BOOK.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/O1_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
     { x: 80, y: 30, do: "o1", opis: "zero" },
     { x: 55, y: 58, do: "o2", opis: "osa lubi lody" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

o1: {
    nazwa: "zero",
    obraz: "o1.png",
    opis: "zero",
    tekst: `O - to litera
    podobna do zera!.`,
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/O%20to%20litera%20podobna%20do%20zera.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/_o_%20to%20litera%20(2).mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
     //{ x: 80, y: 30, do: "O1", opis: "zero" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

o2: {
    nazwa: "osy",
    obraz: "o2.png",
    opis: "zero",
    tekst: `Osa lubi lody,
    Osa lubi sok.
    Kto dał osom wody?
    Wody dał im smok.`,
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/osa_lubi_lody.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/osaLubiLodyPiosenka.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
     //{ x: 80, y: 30, do: "O1", opis: "zero" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
    
T: {
    nazwa: "T t",
    obraz: "t.png",
    opis: "trawa krety",
    tekst: `To [trawa], to [krety].
To [nuty], to [flety].
To [teleskop], to [planety].
To [skarbonka], to [monety].`,
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/to_trawa_to_krety_CZYT.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/toTrawaOK_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
     { x: 80, y: 30, do: "t1", opis: "tulipany" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

t1: {
    nazwa: "tulipany",
    obraz: "t1.png",
    opis: "tulipany",
    tekst: `Tulipany na tapecie 
    grały sobie w Ecie - Pecie. 
    Grały w piątek i we wtorek,
    przegapiły podwieczorek. 
    Grały w czwartek i we środę,
    zapomniały wypić wodę.
    
Nie słyszały, że skowronek 
nuci refren wiosny. 
Nie widziały, że za oknem 
maj radosny.

Tulipany na tapecie 
grały sobie w Ecie - Pecie. 
Rozbolały je łodygi, 
więc zaczęły grać na migi. 
Lecz gdy im zdrętwiały liście, 
to przestały, oczywiście.

Usłyszały, że skowronek 
nuci refren wiosny. 
Zobaczyły, że za oknem 
maj radosny.`,
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/tulipany na tapecie.mp3.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/tulipanyNaTapeciePiosenka.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

    

A: {
    nazwa: "A a",
    obraz: "a.png",
    opis: "tatusiowie",
    tekst: `[koń] to tata [źrebak].
[pies] to tata [szczeniak].
[kogut] to tata [pisklę].
A to? 
[kot] [kociątko]
[kaczor] to tata [kaczątko].
[baran] to tata [jagnię].
[byk] to tata [cielątko].
A to?
[prosiak] [prosiątko]
`,
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/Konik%20to%20tata.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/Konik%20to%20tata%20%C5%BArebaczka..mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
    

M: {
    nazwa: "M m",
    obraz: "m.png",
    opis: "mama, tata, tama, mata",
    tekst: `To mama.
To tata.
Tam tama.
Tam mata.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/toMamaToTataCZYTANE.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/toMamaToTataPiosenka.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },


K: {
    nazwa: "K k",
    obraz: "k.png",
    opis: "oczy",
    tekst: `To oko [ślimak].
    O tak!
    A to oko [rak].
    Tak, tak!
    To oko [pająk].
    O tak!
    A to oko Tomka?
    Tak! Tak!`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/K_czytanka_oko.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/K_piosenka_oko1.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

  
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
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/start_L_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/start_L_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

  
E: {
    nazwa: "E e",
    obraz: "e.png",
    opis: "Ola i Ela mierzą etole",
    tekst: `To toaletka Eli i Oli.
O! Ile tam etoli!
A kto ❤️ etole?
Ela, Ola i...
mole!`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/E_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/E_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },


I: {
    nazwa: "I i",
    obraz: "i.png",
    opis: "Mama i Ala przy krosnach",
    tekst: `Mama Ali tka kilim.
Ma 2 motki [niebieski] i 3 [czerwony]. 
  2 i 3 to 5
A to Ala.
A tam?
Tam makatka Ali.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/I_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/I_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },





















  
  
};
