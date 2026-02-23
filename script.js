// BLOQUEAR MOBILE
if (window.innerWidth < 1000) {
  document.getElementById("mobileBlock").style.display = "block";
  document.getElementById("conteudo").style.display = "none";
}

const botao = document.getElementById("botao");

let fugas = 0;
const maxFugas = 12;
let modoFugaAtivo = false;

// posição inicial centralizada
botao.style.left = "50%";
botao.style.top = "50%";
botao.style.transform = "translate(-50%, -50%)";

// 👇 PRIMEIRO CLIQUE ATIVA O CAOS
botao.addEventListener("click", (e) => {
  if (!modoFugaAtivo) {
    e.preventDefault(); // impede ação normal
    modoFugaAtivo = true;

    // imediatamente foge na hora do clique
    fugir();
  }
});

document.addEventListener("mousemove", (e) => {

  if (!modoFugaAtivo) return;
  if (fugas >= maxFugas) return;

  const rect = botao.getBoundingClientRect();

  const distanciaX = Math.abs(e.clientX - rect.left);
  const distanciaY = Math.abs(e.clientY - rect.top);

  if (distanciaX < 120 && distanciaY < 60) {
    fugir();
  }
});

function fugir() {

  botao.style.left = Math.random() * (window.innerWidth - 200) + "px";
  botao.style.top = Math.random() * (window.innerHeight - 100) + "px";
  botao.style.transform = "none";

  fugas++;

  if (fugas >= maxFugas) {
    ativarFinal();
  }
}

function ativarFinal() {

  document.getElementById("conteudo").style.display = "none";

  const black = document.getElementById("blackScreen");
  black.style.display = "block";

  setTimeout(() => {

    black.style.display = "none";

    const video = document.getElementById("memeVideo");
    video.style.display = "block";
    video.volume = 1.0;
    video.play();

  }, 2000);
}