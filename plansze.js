// Tutaj mieszkają dane wszystkich literek i ich podplansz.
const kolejnosc = ["O","T","A","M","K","L","I","E","D","Y","N","B","U","C"];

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
     { x: 80, y: 31, do: "O1", opis: "zero" },
     { x: 55, y: 58, do: "O2", opis: "osa lubi lody" },
     { x: 11, y: 77, do: "O3", opis: "owieczka" },  
     { x: 35, y: 41, do: "O4", opis: "falski_O" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

O1: {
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

O2: {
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

   O3: {
    nazwa: "owieczka",
    obraz: "o3.png",
    opis: "owieczka",
    tekst: `Od rana owieczka po łące biegała,
wśród maków i mleczy stokrotek szukała.
Dwie rosły pod płotem, trzy obok maślaków
i jedna przy starym wiatraku.

A po co owieczka szukała stokrotek?
Bo w gości do kózki pójść miała ochotę!
Bez kwiatków też mogła to zrobić, rzecz jasna,
lecz chciała z bukietem i basta.

Już miała owieczka stokrotki pozrywać,
gdy nagle poczuła, że chce je podziwiać!
- Nie mogę was zerwać, kwiatuszki malutkie! –
szepnęła owieczka ze smutkiem.

Co teraz mam zrobić? Z czym pójść do sąsiadki?
Wziąć ciasto drożdżowe czy dwie czekoladki?
A może dżem z malin? Sok? Miód? Barszczu wazę?
- Już wiem, namaluję obrazek!

A co na obrazku powstało? 
Co kózce zaniesie owieczka?
Ja nie wiem, to twoja bajeczka.`,
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/O_czytanka_owieczka.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/O_piosenka_owieczka.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
     //{ x: 80, y: 30, do: "O1", opis: "zero" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  }, 

O4: {
    nazwa: "O o",
    rodzic: "O",
    uklad: "falski",
    obraz: "O_osa_kwadrat.webp",
    opis: "osa na łące",
    zdania: [
      { tekst: "Tu lata osa.", dzwiek: "tuLataOsa.mp3" },
      { tekst: "Ta osa lata i lata.", dzwiek: "taOsaLataiLata.mp3" },
    ],
    wyrazy: [
      { tekst: "osa", dzwiek: "osa1.mp3" },
      { tekst: "ta", dzwiek: "ta.mp3" },
      { tekst: "tu", dzwiek: "tu.mp3" },
      { tekst: "lata", dzwiek: "lata.mp3" },
    ],
    obrazki: [
      { nazwa: "okno", obraz: "okno.webp", dzwiek: "okno.mp3" },
      { nazwa: "osty", obraz: "osty.webp", dzwiek: "osty.mp3" },
      { nazwa: "owoce", obraz: "owoce.webp", dzwiek: "owoce.mp3" },
      { nazwa: "orzel", obraz: "orzel.webp", dzwiek: "orzel.mp3" },
    ],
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
     { x: 80, y: 30, do: "T1", opis: "tulipany" },
     { x: 30, y: 55, do: "T2", opis: "falski_T" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },


    

T1: {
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
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/tulipany na tapecie.mp3", 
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

 T2: {
    nazwa: "T t",
    rodzic: "T",
    uklad: "falski",
    obraz: "T_Tomek_tata_winieta.webp",
    opis: "Tomek i tata",
    zdania: [
      { tekst: "To Tomek.", dzwiek: "toTomek.mp3" },
      { tekst: "A to tata Tomka.", dzwiek: "aToTataTomka.mp3" },
    ],
    wyrazy: [
      { tekst: "tata", dzwiek: "tata.mp3" },
      { tekst: "Tomek", dzwiek: "tomek.mp3" },
      { tekst: "to", dzwiek: "to.mp3" },
    ],
    obrazki: [
      { nazwa: "tygrys", obraz: "tygrys.webp", dzwiek: "tygrys.mp3" },
      { nazwa: "trabka", obraz: "trabka.webp", dzwiek: "trabka.mp3" },
      { nazwa: "tulipany", obraz: "tulipany.webp", dzwiek: "tulipany.mp3" },
      { nazwa: "tort", obraz: "tort.webp", dzwiek: "tort.mp3" },
    ],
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
       { x: 80, y: 30, do: "A1", opis: "alejka" },
       { x: 30, y: 70, do: "A2", opis: "falski_A" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },


A1: {
    nazwa: "alejka",
    obraz: "t2.png",
    opis: "alejka",
    tekst: `Tu uliczka, tam alejka,
a w alejce czarodziejka.
Czarodziejka z neseserem
po miasteczku gna rowerem,
by w sklepiku, tuż za skwerem
kupić pyszne rurki z serem.

Tutaj bulwar, tam ryneczek,
Baba-Jaga rurki piecze.
Hokus Pokus, Czary Mary!
Z rurek sypią się talary.

Tu alejka, tam ulica, 
na ulicy czarownica.
Czarownica z wielkim workiem
po miasteczku gna motorkiem,
by w cukierni "Pod Faworkiem"
kupić tort z magicznym wzorkiem.

Tutaj deptak, tam ryneczek,
Baba-Jaga torty piecze.
Hokus Pokus, Czary Mary!
Z tortów sypią się talary.
`,
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/tu%20alejka%20tam%20ryneczek.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/tuUliczkaPiosenka.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
    
A2: {
    nazwa: "A a",
    rodzic: "A",
    uklad: "falski",
    obraz: "A_Adam_Atosek.webp",
    opis: "osa na łące",
    zdania: [
      { tekst: "To Atosek.", dzwiek: "toAtosek.mp3" },
      { tekst: "Atosek to piesek Adama.", dzwiek: "atosekToPiesek.mp3" },
    ],
    wyrazy: [
      { tekst: "Adam", dzwiek: "adam.mp3" },
      { tekst: "piesek", dzwiek: "piesek.mp3" },
      { tekst: "Atosek", dzwiek: "atosek.mp3" },
    ],
    obrazki: [
      { nazwa: "akordeon", obraz: "akordeon.webp", dzwiek: "akordeon.mp3" },
      { nazwa: "ananas", obraz: "ananas.webp", dzwiek: "ananas.mp3" },
      { nazwa: "agrafka", obraz: "agrafka.webp", dzwiek: "agrafka.mp3" },
      { nazwa: "akwarium", obraz: "akwarium.webp", dzwiek: "akwarium.mp3" },
    ],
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
     { x: 80, y: 30, do: "M1", opis: "motyle" },
     { x: 30, y: 73, do: "M2", opis: "Melka i mama" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
    
    
M1: {
    nazwa: "motyle",
    obraz: "m1.png",
    opis: "motyle",
    tekst: `Dwa motyle na rabatce, 
    dwa na starym klonie. 
    Jeden lata nad kominem, 
    Ojej! Jeden tonie!
    
Uratuje go gawronek, 
bo gawronek ma ogonek! 
Da ogonek motylkowi 
i tak z wody go wyłowi!`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/dwa%20motyle.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/dwaMotyleNaRabatcePiosenka.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
    // { x: 80, y: 30, do: "M1", opis: "xxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
    
  // Wzór falskostrony: wszystkie pliki pochodzą z repozytorium elementarzyk.
  M2: {
    nazwa: "M m",
    rodzic: "M",
    uklad: "falski",
    obraz: "M_Melka_mama.webp",
    opis: "Melka maluje budkę dla ptaków razem z mamą.",
    zdania: [
      { tekst: "To Melka i mama.", dzwiek: "toMelkaiMama.mp3" },
      { tekst: "Melka maluje.", dzwiek: "melkaMaluje.mp3" },
    ],
    wyrazy: [
      { tekst: "Melka", dzwiek: "melka.mp3" },
      { tekst: "mama", dzwiek: "mama.mp3" },
      { tekst: "maluje", dzwiek: "maluje.mp3" },
    ],
    obrazki: [
      { nazwa: "maki", obraz: "maki.webp", dzwiek: "maki.mp3" },
      { nazwa: "małpka", obraz: "malpka.webp", dzwiek: "malpka.mp3" },
      { nazwa: "maliny", obraz: "maliny.webp", dzwiek: "maliny.mp3" },
      { nazwa: "mleko", obraz: "mleko.webp", dzwiek: "mleko.mp3" },
    ],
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
             { x: 40, y: 50, do: "K1", opis: "kula" },
             { x: 12, y: 32, do: "K2", opis: "koty" },
             { x: 9, y: 68, do: "K3", opis: "mak" },
             { x: 61, y: 38, do: "K4", opis: "falski_K" },
        
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

 K4: {
    nazwa: "K k",
    rodzic: "K",
    uklad: "falski",
    obraz: "K_Kama_Tomek.webp",
    opis: "dzieci z kotkami.",
    zdania: [
      { tekst: "To Kama i Tomek.", dzwiek: "toKamaiTomek.mp3" },
      { tekst: "A to kotka i kotek.", dzwiek: "aToKotkaiKotek.mp3" },
    ],
    wyrazy: [
      { tekst: "Kama", dzwiek: "kama.mp3" },
      { tekst: "kotek", dzwiek: "kotek.mp3" },
      { tekst: "kotka", dzwiek: "kotka.mp3" },
    ],
    obrazki: [
      { nazwa: "kangurek", obraz: "kangurek.webp", dzwiek: "kangurek.mp3" },
      { nazwa: "kamyki", obraz: "kamyki.webp", dzwiek: "kamyki.mp3" },
      { nazwa: "klosy", obraz: "klosy.webp", dzwiek: "klosy.mp3" },
      { nazwa: "kaktus", obraz: "kaktus.webp", dzwiek: "kaktus.mp3" },
      { nazwa: "korale", obraz: "korale.webp", dzwiek: "korale.mp3" },
      { nazwa: "kleks", obraz: "kleks.webp", dzwiek: "kleks.mp3" },
      { nazwa: "kufer", obraz: "kufer.webp", dzwiek: "kufer.mp3" },
      { nazwa: "kukielka", obraz: "kukielka.webp", dzwiek: "kukielka.mp3" },
    ],
  },
    

    K1: {
    nazwa: "kula",
    obraz: "k1.png",
    opis: "kula",
    tekst: `Dumała kula nad ranem: 
    - Czy kule to bańki mydlane? 
    - Czy kula w środku jest pusta? 
    - Czy kula ma oczy i usta? 
    - Czy kula się turla, czy kula? 
    - A kiedy kula się skuli, 
    to co pozostaje z tej kuli?
    
Dumała aż po kolację: 
- Czy kule lubią wakacje? 
- Czy kula o kulach chadza? 
- Czy kula u nogi przeszkadza?
- Czy sfera ją ogranicza? 
- A kiedy kula już zaśnie, 
czy będzie kulą? 
No właśnie!`,
    czytanka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/dumala%20kula.mp3", 
    piosenka: "https://raw.githubusercontent.com/ewakacha/elementarzyk/main/dumalaKulaNadRanemPiosenka.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },


    K2: {
    nazwa: "koty",
    obraz: "k2.png",
    opis: "koty",
    tekst: `
    To Koko.
    Koko to kot Tomka.
    Koko ❤️ Tomka.
    
    A Kama ma kotka?
    Tak, oto Motka.
    Motka to kotka.
    `,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/motki_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/ToKoko_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },


    K3: {
    nazwa: "maki",
    obraz: "k3.webp",
    opis: "maki",
    tekst: `To Kama.
    Kama ma mak.
    - O tak! 
    Mam mak!
    
    A to mak Tomka.
    - Tak, tak!
    Mam mak!`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/maki_CZYT.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/kamaiMak.mp3", 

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
      { x: 80, y: 60, do: "L1", opis: "latawce" },
      { x: 40, y: 50, do: "L2", opis: "las" },
      { x: 20, y: 70, do: "L3", opis: "lemury" },
      { x: 50, y: 78, do: "L3", opis: "lemury" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

  L1: {
    nazwa: "latawce",
    obraz: "l1.png",
    opis: "latawce",
    tekst: `Leżę sobie na trawce
i podziwiam latawce:
Ach!
Ten ciemnozielony
ma cztery ogony
i chwali się nimi jak paw.

Tuż nad nim dwie kaczki,
latawce bliźniaczki,
nurkują w obłoki, 
jak w staw.

A tamten wygląda 
jak wąż anakonda!
Czyżby znalazł tam, wysoko,
niewidzialne Orinoko?

Wiatr za linki lekko szarpie,
mówi: Będę grał na harfie!
I gra.
Pięknie gra, wspaniale!
Wiatr harfista,
wielki talent!`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/latawce_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/LatawcePIOS2.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      //{ x: 80, y: 30, do: "L1", opis: "latawce" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },



L2: {
    nazwa: "las",
    obraz: "l2.png",
    opis: "las",
    tekst: `Idzie sobie mały jeżyk
i rozgląda się ciekawie:
Słonko świeci, drzewa szumią…
O, coś piszczy w leśnej trawie!

 
Biegnie lisek, kitka ruda,
nad nim lecą dwa żurawie.
Słonko świeci, drzewa szumią,
czy coś piszczy w leśnej trawie?

 
Sowa z dziupli dziób wychyla,
czarny bociek drepcze w stawie.
Słonko świeci, drzewa szumią,
a co piszczy w leśnej trawie?`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/L_czytanka_las.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/L_piosenka_las.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      //{ x: 80, y: 30, do: "L1", opis: "latawce" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },


L3: {
    nazwa: "lemury",
    obraz: "l3.png",
    opis: "lemury",
    tekst: `Niektóre lemury
lubią konfitury.

Te najmniejsze i figlarne
smażą je z porzeczki czarnej.

A lemury bardzo duże
wybierają dziką różę.
 
Sędziwe i całkiem siwe
robią powidła ze śliwek.

Gdy przypadkiem się ogolą -
marmoladę z malin wolą.

Lemur, który kocha tańczyć,
dżem przyrządza z pomarańczy.

A ty, gdybyś był lemurem,
jaką jadłbyś konfiturę?`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/L_czytanka_lemury.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/L_piosenka_lemury.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      //{ x: 80, y: 30, do: "L1", opis: "latawce" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

  L4: {
    nazwa: "L l",
    rodzic: "L",
    uklad: "falski",
    obraz: "L_Kama_lalki.webp",
    opis: "lalki Kamy",
    zdania: [
      { tekst: "To lalki Kamy.", dzwiek: "toLalkiKamy.mp3" },
      { tekst: "Ta ma kok,", dzwiek: "taMaKok.mp3" },
      { tekst: "a ta ma loki.", dzwiek: "aTaMaLoki.mp3" },  
    ],
    wyrazy: [
      { tekst: "kok", dzwiek: "kok.mp3" },
      { tekst: "loki", dzwiek: "loki.mp3" },
      { tekst: "lalki", dzwiek: "lalki.mp3" },
    ],
    obrazki: [
{ nazwa: "lis", obraz: "lis.webp", dzwiek: "lis.mp3" },
{ nazwa: "listki", obraz: "listki.webp", dzwiek: "ananas.mp3" },
{ nazwa: "lizak", obraz: "lizak.webp", dzwiek: "lizak.mp3" },
{ nazwa: "lody", obraz: "lody.webp", dzwiek: "lody.mp3" },
{ nazwa: "las", obraz: "las.webp", dzwiek: "las.mp3" },
{ nazwa: "len", obraz: "len.webp", dzwiek: "len.mp3" },
{ nazwa: "lew", obraz: "lew.webp", dzwiek: "lew.mp3" },
{ nazwa: "lina", obraz: "lina.webp", dzwiek: "lina.mp3" },
{ nazwa: "lotka", obraz: "lotka.webp", dzwiek: "lotka.mp3" },
{ nazwa: "akwarium", obraz: "akwarium.webp", dzwiek: "akwarium.mp3" },
{ nazwa: "lotos", obraz: "lotos.webp", dzwiek: "lotos.mp3" },
{ nazwa: "lupa", obraz: "lupa.webp", dzwiek: "lupa.mp3" },
{ nazwa: "lusterko", obraz: "lusterko.webp", dzwiek: "lusterko.mp3" },
{ nazwa: "lalki", obraz: "lalki.webp", dzwiek: "lalki.mp3" },
    ],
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

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
     { x: 80, y: 30, do: "I1", opis: "wyliczanka" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },



I1: {
    nazwa: "wyliczanka",
    obraz: "i1.png",
    opis: "wyliczanka",
    tekst: `kalka i lalka
    klamka i kitka
    kotka i lotka
    kilim i klitka
    makatka i klatka
    kakao i kit
    tomik i komik
    koala i mit`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/I_wyliczanka_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/I_wyliczanka_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej i góry.
    motylki: [
      // { x: 80, y: 30, do: "L1", opis: "Zobacz lamę" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

D: {
    nazwa: "D d",
    obraz: "d.png",
    opis: "modele i modelki",
    tekst: `To Adelka i dom Adelki.
Tam Adelka ma modele.
O, [samolot] Adelki lata!
A te modele? [auto] [statek] 

To Adam i dom Adama.
Adam to atleta i komik!
Ma medale i loki.
Ale model! 

A to lama - dama.
Ma [korale] i kok.
Ta Lotka to modelka!`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/D_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/D_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },


Y: {
    nazwa: "Y y",
    obraz: "y.png",
    opis: "piknik",
    tekst: `Mamy daktyle?
Tak, mamy!
Daktyl dla Tymka
i daktyl dla lamy!

A lody mamy?
Tak, mamy!
Lody dla taty
i lody dla mamy!

A dla Edyty?
Motyle!
Tam 2, tam 5, tam 3!
O, ile motyli!
Ile?`,
    czytanka: "Y_startowa_PIOS.mp3", 
    piosenka: "Y_startowa_BOOK.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },



N: {
    nazwa: "N n ",
    obraz: "n.png",
    opis: "klon",
    tekst: `Oto Antek, a to klon.
Na nim domek?
Nie, to dom!

Dym nad kominem,
nad nim - antena
neon nad oknem ...
A [drzwi] ?
Nie ma...!.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/N_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/N_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },



B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "komoda",
    tekst: `Komoda Bolka ma blokady. 
A Bolek ma tam bilety na balet! 

klik – klik – klik – tadam! 
I Bolek ma bidon. 
To nie ten kod! 

klik – klik – klik – tadam! 
I Bolek ma bilon. 
To nie ten kod! 

klik – klik – klik – tadam! 
I Bolek ma balon! 
To nie ten kod! 

– Bidon, bilon, balon mam, 
a bilety? Nadal tam! 
Kto ma kody do komody?`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/B_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/B_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },



    
U: {
    nazwa: "U u",
    obraz: "u.png",
    opis: "dudy",
    tekst: `Ta budka to klub 
    dudka i mamutka.
O! To nuty menueta?

Dudy dudka:
– Du, du, du!
Ale debiut!

Tuba mamutka:
– Tu, tu, tu!
Ale udany duet!`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/U_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/U_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },

    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/

    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/

    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/

    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    /*
B: {
    nazwa: "B b",
    obraz: "b.png",
    opis: "xxxxx",
    tekst: `Tekst w przygotowaniu.`,
    czytanka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_BOOK.mp3", 
    piosenka: "https://github.com/ewakacha/elementarzyk/raw/refs/heads/main/X_startowa_PIOS.mp3", 

    // Motylki położone na ilustracji w procentach od lewej 
    motylki: [
    // { x: 60, y: 70, do: "I1", opis: "xxxxxxx" },
    ],

    // Ćwiczeń można dopisywać dowolnie dużo.
    cwiczenia: [
      // { nazwa: "Znajdź lotkę", do: "L1" },
    ]
  },
*/


    
    






  



































//uwaga, końcowy nawias tam mam!    
};
