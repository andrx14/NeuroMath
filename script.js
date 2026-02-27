let modoGrados = false;
let chart;

function cambiarModo() {
  modoGrados = !modoGrados;
  document.getElementById("modoTexto").innerText = modoGrados ? "Grados" : "Radianes";
}

function agregar(valor) {
  document.getElementById("operacion").value += valor;
}

function borrar() {
  document.getElementById("operacion").value = "";
  document.getElementById("resultado").innerHTML = "";
}

function borrarUno() {
  const input = document.getElementById("operacion");
  input.value = input.value.slice(0, -1);
}

function calcular() {
  let entrada = document.getElementById("operacion").value;
  const resultadoDiv = document.getElementById("resultado");

  try {
    if (modoGrados) {
      entrada = entrada.replace(/sin\((.*?)\)/g, "sin(($1) * pi / 180)");
      entrada = entrada.replace(/cos\((.*?)\)/g, "cos(($1) * pi / 180)");
      entrada = entrada.replace(/tan\((.*?)\)/g, "tan(($1) * pi / 180)");
    }

    const resultado = math.evaluate(entrada);
    resultadoDiv.innerHTML = "<strong>Resultado:</strong> " + resultado;

    guardarHistorial(entrada + " = " + resultado);

  } catch {
    resultadoDiv.innerHTML = "Error en la operación";
  }
}

function guardarHistorial(texto) {
  let historial = JSON.parse(localStorage.getItem("historial")) || [];
  historial.push(texto);
  localStorage.setItem("historial", JSON.stringify(historial));
  mostrarHistorial();
}

function mostrarHistorial() {
  let historial = JSON.parse(localStorage.getItem("historial")) || [];
  const lista = document.getElementById("historial");
  lista.innerHTML = "";
  historial.slice(-5).forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    lista.appendChild(li);
  });
}

function graficar() {
  let entrada = document.getElementById("operacion").value;

  const xValores = [];
  const yValores = [];

  for (let x = -10; x <= 10; x += 0.5) {
    try {
      const y = math.evaluate(entrada, { x: x });
      xValores.push(x);
      yValores.push(y);
    } catch {}
  }

  const ctx = document.getElementById("grafica");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: xValores,
      datasets: [{
        label: "Gráfica",
        data: yValores,
        borderWidth: 2
      }]
    }
  });
}

mostrarHistorial();