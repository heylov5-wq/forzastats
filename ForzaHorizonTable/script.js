function bestzeitMarkieren(tabelleId) {
  const tabelle = document.getElementById(tabelleId);
  const zeilen = tabelle.querySelectorAll("tbody tr");

  function zeitInSekunden(zeitText) {
    const teile = zeitText.split(":");
    const minuten = parseFloat(teile[0]);
    const sekunden = parseFloat(teile[1]);
    return minuten * 60 + sekunden;
  }

  let schnellsteZeit = Infinity;

  zeilen.forEach(function (zeile) {
    const zeitZelle = zeile.querySelectorAll("td")[1];
    const sekunden = zeitInSekunden(zeitZelle.textContent);
    if (sekunden < schnellsteZeit) {
      schnellsteZeit = sekunden;
    }
  });

  zeilen.forEach(function (zeile) {
    const zeitZelle = zeile.querySelectorAll("td")[1];
    const sekunden = zeitInSekunden(zeitZelle.textContent);
    if (sekunden === schnellsteZeit) {
      zeile.classList.add("bestzeit");
    }
  });
}

bestzeitMarkieren("goliath-tabelle");
bestzeitMarkieren("soni-tabelle");