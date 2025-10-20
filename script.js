function calcularIngredientes(massaTotal, hidratacao) {
  const farinha = massaTotal / (1 + hidratacao / 100);
  const agua = farinha * (hidratacao / 100);

  return {
    farinha: Math.round(farinha),
    agua: Math.round(agua),
  };
}

// UI wiring
document.addEventListener("DOMContentLoaded", () => {
  const weightInput = document.getElementById("weight");
  const calculateButton = document.getElementById("btn-calcular");
  const errorBox = document.getElementById("error");
  const resultsBox = document.getElementById("results");
  const farinhaSpan = document.getElementById("resultado-farinha");
  const aguaSpan = document.getElementById("resultado-agua");
  const yeastLongSpan = document.getElementById("yeast-long");
  const yeastMediumSpan = document.getElementById("yeast-medium");
  const yeastShortSpan = document.getElementById("yeast-short");

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = !message;
    if (message) resultsBox.hidden = true;
  }

  function handleCalculate() {
    const selectedHydration = document.querySelector(
      'input[name="hydration-percentage"]:checked'
    );
    const massaDesejada = parseFloat(weightInput.value.replace(",", "."));

    if (!selectedHydration) {
      showError("Selecione uma hidratação.");
      return;
    }
    if (isNaN(massaDesejada) || massaDesejada <= 0) {
      showError("Informe uma massa válida em gramas (ex: 500).");
      return;
    }

    showError("");
    const hidratacao = parseFloat(selectedHydration.value);
    const { farinha, agua } = calcularIngredientes(massaDesejada, hidratacao);

    farinhaSpan.textContent = `${farinha} g`;
    aguaSpan.textContent = `${agua} g`;

    // Yeast suggestions based on flour weight
    const yeastLongMin = Math.round(farinha * 0.001); // 0.1%
    const yeastLongMax = Math.round(farinha * 0.003); // 0.3%
    const yeastMediumMin = Math.round(farinha * 0.005); // 0.5%
    const yeastMediumMax = Math.round(farinha * 0.01); // 1%
    const yeastShortMin = Math.round(farinha * 0.015); // 1.5%
    const yeastShortMax = Math.round(farinha * 0.02); // 2%

    yeastLongSpan.textContent = `${yeastLongMin}–${yeastLongMax} g`;
    yeastMediumSpan.textContent = `${yeastMediumMin}–${yeastMediumMax} g`;
    yeastShortSpan.textContent = `${yeastShortMin}–${yeastShortMax} g`;
    resultsBox.hidden = false;
  }

  calculateButton.addEventListener("click", handleCalculate);
  weightInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleCalculate();
    }
  });
});
