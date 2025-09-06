
const tempRange = document.getElementById("sliderRango");
const estado = document.getElementById("estado");

function actualizar(){
  const valor = tempRange.value 

  if (valor < 25) {
      document.body.className = "frio"
      estado.textContent = "Fria";
      document.body.className = "Fria"
    } else if (valor >= 25 & valor < 50) {
        estado.textContent = "Normal";
        document.body.className = "Normal"
    } else if (valor >= 50 & valor < 75) {
        estado.textContent = "Caluroso";
        document.body.className = "Caluroso"
    } else {
        estado.textContent = "Muy caliente";
        document.body.className = "Muycaliente"
}
}

tempRange.addEventListener("input", actualizar)
