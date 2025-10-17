const botaoPlayPause = document.getElementById("play-pause");
const botaoAvancar = document.getElementById("avançar");
const botaoVoltar = document.getElementById("voltar");
const audio = document.getElementById("id-jojo");
const imagem = document.getElementById("jojo");
const musicaName = document.getElementById("musica-name");
const bandaName = document.getElementById("banda-name");
const standName = document.getElementById("stand-name");
const qdtMusica = 10;
const qdtImagem = 10;
const musica = [
  "shine on you crazy diamond",
  "Killer Queen",
  "Prince - Gold",
  "The Court Of The Crimson King",
  "Stone Free",
  "Made In Heaven",
  "Tusk",
  "Dirty Deeds Done Dirt Cheap",
  "Soft and Wet",
  "The Wonder of you",
];
const banda = [
  "Pink Floyd",
  "Queen",
  "Prince",
  "King Crimson",
  "Jimi Hendrix",
  "Queen",
  "Fleetwood Mac",
  "AC/DC",
  "Prince",
  "Elvis Presley ",
];

const stand = [
  "Crazy Diamond",
  "Killer Queen",
  "Golden Experience",
  "King Crimson",
  "Stone Free",
  "Made in Heaven",
  "Tusk",
  "D4C",
  "Soft and Wet",
  "Wonder of You",
];

const backgrounds = [
  "./Jojo/stands/wallpaper/fundo 1.jpg",
  "./Jojo/stands/wallpaper/fundo 2.jpg",
  "./Jojo/stands/wallpaper/fundo 3.jpg",
  "./Jojo/stands/wallpaper/fundo 4.jpg",
  "./Jojo/stands/wallpaper/fundo 5.jpg",
  "./Jojo/stands/wallpaper/fundo 6.jpg",
  "./Jojo/stands/wallpaper/fundo 7.jpg",
  "./Jojo/stands/wallpaper/fundo 8.jpg",
  "./Jojo/stands/wallpaper/fundo 9.jpg",
  "./Jojo/stands/wallpaper/fundo 10.jpg",
];

let imagemAtual = 1;
let taTocando = false;
let musicaAtual = 1;

function tocarMusica() {
  console.log("clicou");
  audio.play();
  taTocando = true;
  console.log("Deu Play");
  botaoPlayPause.classList.add("tocando");
}

function pausarMusica() {
  console.log("clicou");
  audio.pause();
  taTocando = false;
  console.log("Deu Pause!");
  botaoPlayPause.classList.remove("tocando");
}

function tocaroupausar() {
  if (taTocando === true) {
    pausarMusica();
  } else {
    tocarMusica();
  }
}
function atualizarTudo() {
  audio.src = "./Jojo/musicas/audio " + musicaAtual + ".m4a";
  imagem.src = "./Jojo/stands/imagem " + musicaAtual + ".jpg";
  musicaName.textContent = musica[musicaAtual - 1];
  bandaName.textContent = banda[musicaAtual - 1];
  standName.textContent = stand[musicaAtual - 1];
  document.body.style.backgroundImage = `url('${
    backgrounds[musicaAtual - 1]
  }')`;
}

// --- Avançar / Voltar ---
function proximaMusica() {
  pausarMusica();
  musicaAtual = musicaAtual < qdtMusica ? musicaAtual + 1 : 1;
  atualizarTudo();
}

function musicaAnterior() {
  pausarMusica();
  musicaAtual = musicaAtual === 1 ? qdtMusica : musicaAtual - 1;
  atualizarTudo();
}

// --- Eventos ---
botaoPlayPause.addEventListener("click", tocaroupausar);
botaoAvancar.addEventListener("click", proximaMusica);
botaoVoltar.addEventListener("click", musicaAnterior);
