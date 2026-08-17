// Gera as linhas do cartão-resposta (elemento-assinatura do hero)
(function buildAnswerCard() {
  const container = document.getElementById("bubbleRows");
  if (!container) return;

  const rows = 5;
  const options = 5; // A B C D E
  const answered = [2, 0, 4, 1, 3]; // índice da bolha preenchida em cada linha

  for (let r = 0; r < rows; r++) {
    const li = document.createElement("li");

    const qn = document.createElement("span");
    qn.className = "qn";
    qn.textContent = String(r + 1).padStart(2, "0");
    li.appendChild(qn);

    const bubbles = document.createElement("span");
    bubbles.className = "bubbles";
    for (let o = 0; o < options; o++) {
      const b = document.createElement("span");
      b.className = "bubble" + (o === answered[r] ? " on" : "");
      bubbles.appendChild(b);
    }
    li.appendChild(bubbles);
    container.appendChild(li);
  }
})();

// Fecha os outros itens do FAQ ao abrir um novo (leitura mais confortável)
document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open) {
      document.querySelectorAll(".faq-item").forEach((other) => {
        if (other !== item) other.open = false;
      });
    }
  });
});
