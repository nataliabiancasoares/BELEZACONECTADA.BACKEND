const lista = document.getElementById("lista-avaliacoes");

function enviar() {

  const nome = document.getElementById("nome").value;
  const nota = document.getElementById("nota").value;
  const comentario = document.getElementById("comentario").value;

  // validação simples (evita vazio)
  if (!nome || !comentario) {
    alert("Preencha todos os campos!");
    return;
  }

  // 1. mostra na tela (front-end)
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${nome}</h3>
    <p>⭐ ${nota}</p>
    <p>${comentario}</p>
  `;

  lista.appendChild(card);

  // 2. envia pro backend (Node.js)
  fetch("http://localhost:3000/avaliacoes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      nome,
      nota,
      comentario
    })
  })
  .then(res => res.json())
  .then(data => {
    console.log("Enviado:", data);
  })
  .catch(err => {
    console.log("Erro ao enviar:", err);
  });

  alert("Avaliação enviada!");
}
