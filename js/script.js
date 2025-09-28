document.addEventListener("DOMContentLoaded", () => {
    console.log("Página cargada: Colombiana de Motores Náuticos - YMotor");
});

function mostrarChat(card) {
  card.querySelector(".chat-hint").style.display = "block";
}

function ocultarChat(card) {
  card.querySelector(".chat-hint").style.display = "none";
}
