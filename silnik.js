// Tu mieszkają wszystkie kafelki.
const literki = "A Ą B C Ć D E Ę F G H I J K L Ł M N Ń O Ó P R S Ś T U W Y Z Ź Ż".split(" ");
const dwuznaki = "sz cz rz ch dz dź dż".split(" ");

// Tu będziesz dopisywać adresy gotowych stron.
// Na przykład: A: "litery/a.html",
// Na razie wszystkie literki otwierają okienko próbne.
const strony = {
  O: "litera.html?litera=O",
  T: "litera.html?litera=T",
  A: "litera.html?litera=A",
  M: "litera.html?litera=M",
  K: "litera.html?litera=K",
  L: "litera.html?litera=L",
  I: "litera.html?litera=I",
  E: "litera.html?litera=E",
  D: "litera.html?litera=D",
  Y: "litera.html?litera=Y",
  N: "litera.html?litera=N",
  B: "litera.html?litera=B",
  U: "litera.html?litera=U"
};

const proba = document.getElementById("proba");
const wybranaLitera = document.getElementById("wybrana-litera");

function pokazKafelki(lista, miejsce) {
  lista.forEach(litera => {
    const kafelek = document.createElement("button");
    kafelek.type = "button";
    kafelek.className = "kafelek";
    kafelek.textContent = litera;

    // Gotowa plansza: przejdź pod jej adres.
    if (strony[litera]) kafelek.classList.add("gotowa");
    kafelek.addEventListener("click", () => {
      if (strony[litera]) {
        window.location.href = strony[litera];
      } else {
        wybranaLitera.textContent = litera.toUpperCase() + " " + litera.toLowerCase();
        proba.showModal();
      }
    });
    miejsce.appendChild(kafelek);
  });
}

pokazKafelki(literki, document.getElementById("literki"));
pokazKafelki(dwuznaki, document.getElementById("dwuznaki"));
