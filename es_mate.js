function calcola() {
  let n = parseInt(document.getElementById("n").value);
  let input = document.getElementById("numeri").value.trim().split(/\s+/);
  if (input.length !== n) {
    document.getElementById("risultato").innerText = "Errore: devi inserire esattamente " + n + " numeri";
    return;
  }
  let somma = 0;
  for (var i = 0; i < n; i++) {
    somma += parseInt(input[i]);
  }
  let media = Math.floor(somma / n);
  document.getElementById("risultato").innerText = somma + " " + media;
}