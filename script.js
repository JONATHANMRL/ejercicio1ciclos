function contarCifras() {
  const num = document.getElementById("numero").value;
  const res = document.getElementById("resultado");
  if (num <= 0 || isNaN(num)) {
    res.textContent = "Ingrese un número entero positivo.";
  } else {
    let cifra = 0;
    let copia = parseInt(num);
    while (copia > 0) {
      cifra++;
      copia = Math.floor(copia / 10);
    }
    if (cifra > 3) {
      res.textContent = "Error: El número tiene más de 3 cifras.";
    } else {
      res.textContent = `Tiene ${cifra} cifra(s).`;
    }
  }
}