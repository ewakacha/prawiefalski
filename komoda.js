// Jedna dodatkowa zabawa, tylko na planszy B.
// Wspólny silnik liter i plansze.js pozostają bez zmian.
(() => {
  const ilustracja = document.getElementById("ilustracja");
  if (new URLSearchParams(location.search).get("litera") !== "B" ||
      ilustracja?.getAttribute("src") !== "b.png") return;

  // Tu można zmienić kod i położenie dwóch miejsc na ilustracji (w %).
  const kod = "372";
  const mysz = { x: 87, y: 65 };
  const zamek = { x: 62, y: 35.2 };
  const magia = document.getElementById("motylki");
  let odkryty = false, rozwiazany = false, wpis = "", czeka = false;
  let timer;

  const iskry = '<span class="iskierka" aria-hidden="true">✦</span>'.repeat(3);
  const myszka = document.createElement("button");
  myszka.type = "button";
  myszka.className = "motylek komoda-mysz";
  myszka.setAttribute("aria-label", "Odkryj karteczkę myszki");
  myszka.style.left = mysz.x + "%";
  myszka.style.top = mysz.y + "%";
  myszka.innerHTML = iskry;
  magia.append(myszka);

  const karteczka = document.createElement("div");
  karteczka.className = "komoda-karteczka";
  karteczka.textContent = kod.split("").join(" · ");
  karteczka.hidden = true;
  karteczka.setAttribute("aria-live", "polite");
  magia.append(karteczka);

  const tabliczka = document.createElement("button");
  tabliczka.type = "button";
  tabliczka.className = "komoda-zamek";
  tabliczka.style.left = zamek.x + "%";
  tabliczka.style.top = zamek.y + "%";
  tabliczka.textContent = "•••";
  tabliczka.setAttribute("aria-label", "Otwórz komodę");
  magia.append(tabliczka);

  const okno = document.createElement("dialog");
  okno.className = "komoda-okno";
  okno.setAttribute("aria-label", "Zamek komody Bolka");
  okno.innerHTML = `
    <button class="komoda-zamknij guzik" type="button" aria-label="Zamknij">×</button>
    <div class="komoda-kod" hidden></div>
    <div class="komoda-panel">
      <div class="komoda-wpis" aria-live="polite"></div>
      <div class="komoda-klawisze"></div>
    </div>
    <div class="komoda-wygrana" hidden aria-label="Dwa bilety na balet">
      <span class="komoda-blysk" aria-hidden="true">✦</span>
      <div class="komoda-bilety" aria-hidden="true">
        <div class="komoda-bilet"><span>✧</span>BALET</div>
        <div class="komoda-bilet"><span>✧</span>BALET</div>
      </div>
    </div>`;
  document.body.append(okno);
  const pole = okno.querySelector(".komoda-wpis");
  const podpowiedz = okno.querySelector(".komoda-kod");
  const panel = okno.querySelector(".komoda-panel");
  const wygrana = okno.querySelector(".komoda-wygrana");
  const klawisze = okno.querySelector(".komoda-klawisze");
  const zamknij = okno.querySelector(".komoda-zamknij");
  for (const cyfra of ["1","2","3","4","5","6","7","8","9","0","⌫"]) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "guzik";
    b.textContent = cyfra;
    if (cyfra === "⌫") b.setAttribute("aria-label", "Usuń ostatnią cyfrę");
    b.addEventListener("click", () => nacisnij(cyfra));
    klawisze.append(b);
  }

  function pokazWpis() {
    pole.textContent = Array.from({length: kod.length}, (_, i) => wpis[i] || "–").join("  ");
  }
  function wyczysc() {
    clearTimeout(timer);
    czeka = false;
    wpis = "";
    pole.classList.remove("komoda-pomylka");
    pokazWpis();
  }
  function pokazBilety() {
    rozwiazany = true;
    panel.hidden = true;
    podpowiedz.hidden = true;
    wygrana.hidden = false;
    karteczka.hidden = true;
    myszka.hidden = true;
    tabliczka.classList.remove("komoda-odkryty");
    tabliczka.textContent = "✦";
    tabliczka.setAttribute("aria-label", "Pokaż bilety na balet");
    okno.setAttribute("aria-label", "Dwa bilety na balet");
    zamknij.focus();
  }
  function nacisnij(cyfra) {
    if (rozwiazany || czeka) return;
    if (cyfra === "⌫") { wpis = wpis.slice(0, -1); pokazWpis(); return; }
    wpis += cyfra;
    pokazWpis();
    if (wpis.length !== kod.length) return;
    if (wpis === kod) { pokazBilety(); return; }
    czeka = true;
    pole.classList.add("komoda-pomylka");
    // Bez punktów i komunikatów o porażce; można po prostu spróbować.
    timer = setTimeout(wyczysc, 450);
  }

  pokazPodpowiedz();
  function pokazPodpowiedz() {
    podpowiedz.textContent = karteczka.textContent;
    podpowiedz.hidden = !odkryty || rozwiazany;
  }
  myszka.addEventListener("click", () => {
    odkryty = true;
    karteczka.hidden = false;
    myszka.hidden = true;
    tabliczka.classList.add("komoda-odkryty");
    pokazPodpowiedz();
    tabliczka.focus({preventScroll: true});
  });
  tabliczka.addEventListener("click", () => {
    wyczysc();
    pokazPodpowiedz();
    okno.showModal();
  });
  zamknij.addEventListener("click", () => okno.close());
  okno.addEventListener("close", () => {
    wyczysc();
    tabliczka.focus({preventScroll: true});
  });
  okno.addEventListener("keydown", e => {
    if (/^[0-9]$/.test(e.key) || e.key === "Backspace") {
      e.preventDefault();
      nacisnij(e.key === "Backspace" ? "⌫" : e.key);
    }
  });
  pokazWpis();
})();
