(() => {
  const $ = id => document.getElementById(id);
  const litera = (new URLSearchParams(location.search).get("litera") || "K").toLocaleUpperCase("pl");
  const pula = (puleGlosek[litera] || []).filter(w =>
    ["początek", "środek", "koniec"].includes(w.gdzie) && nazwaKarty(w.wyraz));
  const pozycje = [...document.querySelectorAll(".pozycja")];
  const audio = $("audio-karty");
  let runda = [], numer = 0, trafiono = false, probaAudio = 0;
  let wypowiedz;
  $("litera-gry").textContent = litera + " " + litera.toLocaleLowerCase("pl");
  $("pytanie").setAttribute("aria-label", "Gdzie słyszysz głoskę " + litera.toLocaleLowerCase("pl") + "?");
  $("szukana-gloska").textContent = litera.toLocaleLowerCase("pl");
  const powrot = "litera.html?litera=" + encodeURIComponent(litera);
  $("powrot").href = $("wroc").href = powrot;
  $("powrot").textContent = "‹ " + litera;
  $("wroc").setAttribute("aria-label", "Wróć do literki " + litera);

  function losuj(lista) {
    const kopia = [...new Map(lista.map(w => [nazwaKarty(w.wyraz), w])).values()];
    for (let i = kopia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [kopia[i], kopia[j]] = [kopia[j], kopia[i]];
    }
    return kopia.slice(0, 7);
  }

  function zatrzymaj() {
    probaAudio++;
    audio.pause();
    audio.removeAttribute("src");
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }

  function powiedz(tekst, numerProby) {
    if (numerProby !== probaAudio) return;
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      $("komunikat").textContent = "Ta przeglądarka nie obsługuje głosu. Otwórz zabawę w Chrome lub użyj nagrania MP3.";
      return;
    }
    wypowiedz = new SpeechSynthesisUtterance(tekst);
    wypowiedz.lang = "pl-PL";
    wypowiedz.rate = .82;
    const polski = speechSynthesis.getVoices().find(v => /^pl(?:[-_]|$)/i.test(v.lang));
    if (polski) wypowiedz.voice = polski;
    if (!polski && speechSynthesis.getVoices().length) {
      $("komunikat").textContent = "Nie znaleziono polskiego głosu. Sprawdź ustawienia syntezy mowy w telefonie.";
      return;
    }
    wypowiedz.onerror = () => {
      if (numerProby === probaAudio) $("komunikat").textContent = "Nie udało się odtworzyć słowa.";
    };
    speechSynthesis.speak(wypowiedz);
  }

  function odsluchaj() {
    const w = runda[numer];
    if (!w) return;
    zatrzymaj();
    const proba = probaAudio;
    const tekst = w.napis || nazwaKarty(w.wyraz);
    const mp3 = w.dzwiek || dzwiekiKart[nazwaKarty(w.wyraz)];
    if (mp3) {
      audio.src = mp3;
      audio.play().catch(() => powiedz(tekst, proba));
    } else powiedz(tekst, proba);
  }

  function pokazPostep() {
    $("runda").replaceChildren();
    runda.forEach((_, i) => {
      const kropka = document.createElement("i");
      kropka.className = i < numer || (i === numer && trafiono) ? "gotowa" : i === numer ? "obecna" : "";
      $("runda").append(kropka);
    });
    $("runda").setAttribute("aria-label", `Ukończono ${numer + Number(trafiono)} z ${runda.length}`);
  }

  function pokazKarte() {
    zatrzymaj();
    trafiono = false;
    const w = runda[numer], nazwa = w.karta || nazwaKarty(w.wyraz);
    const img = $("obraz-karty");
    $("karta").classList.remove("zapasowa", "ponow");
    img.alt = "";
    img.onerror = () => {
      img.onerror = null;
      if (kartyZapasowe[nazwa]) {
        $("karta").classList.add("zapasowa");
        img.onerror = () => { img.onerror = null; img.alt = "Brak obrazka"; };
        img.src = stareObrazki + kartyZapasowe[nazwa];
      } else img.alt = "Brak obrazka";
    };
    img.src = pobierzKarte(nazwa);
    $("slowo").replaceChildren();
    $("odpowiedz").classList.remove("trafiona");
    $("komunikat").textContent = "";
    $("dalej").disabled = true;
    $("dalej").classList.remove("gotowy");
    $("dalej").textContent = numer === runda.length - 1 ? "✓" : "›";
    $("dalej").setAttribute("aria-label", numer === runda.length - 1 ? "Zakończ" : "Dalej");
    pozycje.forEach(b => { b.disabled = false; b.classList.remove("trafiona"); });
    pokazPostep();
  }

  function odslonSlowo(w) {
    const tekst = w.napis || nazwaKarty(w.wyraz);
    const male = tekst.toLocaleLowerCase("pl");
    const szukana = litera.toLocaleLowerCase("pl");
    let i = w.gdzie === "koniec" ? male.lastIndexOf(szukana) : male.indexOf(szukana);
    $("slowo").replaceChildren();
    if (i < 0) { $("slowo").textContent = tekst; return; }
    const mark = document.createElement("mark");
    mark.textContent = tekst.slice(i, i + szukana.length);
    $("slowo").append(tekst.slice(0,i), mark, tekst.slice(i + szukana.length));
  }

  function wybierz(b) {
    if (trafiono || !runda[numer]) return;
    const w = runda[numer];
    if (b.dataset.gdzie !== w.gdzie) {
      $("komunikat").textContent = "";
      $("karta").classList.remove("ponow");
      void $("karta").offsetWidth;
      $("karta").classList.add("ponow");
      odsluchaj();
      return;
    }
    trafiono = true;
    b.classList.add("trafiona");
    pozycje.forEach(p => p.disabled = true);
    $("komunikat").textContent = "";
    odslonSlowo(w);
    $("odpowiedz").classList.add("trafiona");
    $("dalej").disabled = false;
    $("dalej").classList.add("gotowy");
    pokazPostep();
  }

  function kolejna() {
    if (!trafiono) return;
    if (++numer >= runda.length) {
      zatrzymaj();
      $("pole-gry").hidden = true;
      $("koniec-gry").hidden = false;
      $("koniec-napis").textContent = "Wszystkie słowa odnalezione!";
      $("koniec-napis").classList.add("tylko-czytnik");
      document.body.classList.add("zakonczona");
      $("wroc").focus({preventScroll: true});
    } else {
      pokazKarte();
      $("karta").focus({preventScroll: true});
    }
  }

  function zacznij() {
    zatrzymaj();
    runda = losuj(pula);
    numer = 0;
    document.body.classList.toggle("zakonczona", !runda.length);
    $("koniec-gry").classList.toggle("brak-kart", !runda.length);
    $("pole-gry").hidden = !runda.length;
    $("koniec-gry").hidden = !!runda.length;
    if (!runda.length) {
      $("koniec-napis").textContent = "Tu jeszcze nie ma kart.";
      $("koniec-napis").classList.remove("tylko-czytnik");
      $("wroc").focus({preventScroll: true});
      return;
    }
    pokazKarte();
  }

  $("karta").addEventListener("click", odsluchaj);
  $("dalej").addEventListener("click", kolejna);
  $("nowa-runda").addEventListener("click", zacznij);
  pozycje.forEach(b => b.addEventListener("click", () => wybierz(b)));
  window.addEventListener("pagehide", zatrzymaj);
  zacznij();
})();
