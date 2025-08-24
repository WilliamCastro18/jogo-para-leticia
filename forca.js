const wordEl = document.getElementById("word");
const lettersEl = document.querySelector(".letters");
const restartBtn = document.getElementById("restart");
const messageEl = document.querySelector(".message");
const canvas = document.getElementById("hangman");
const ctx = canvas.getContext("2d");

const WORD = "parabens";
let guessed = [];
let mistakes = 0;
const maxMistakes = 6;

// teclado QWERTY
const KEYS = [
  'q','w','e','r','t','y','u','i','o','p',
  'a','s','d','f','g','h','j','k','l',
  'z','x','c','v','b','n','m'
];

// desenha base da forca
function drawBase() {
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;

  ctx.beginPath(); ctx.moveTo(10,240); ctx.lineTo(150,240); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40,240); ctx.lineTo(40,20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40,20); ctx.lineTo(120,20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(120,20); ctx.lineTo(120,50); ctx.stroke();
}

// partes do corpo
function drawPart(step) {
  ctx.strokeStyle = "#ff4757";
  ctx.lineWidth = 2;
  switch(step) {
    case 1: ctx.beginPath(); ctx.arc(120,70,20,0,Math.PI*2); ctx.stroke(); break;
    case 2: ctx.beginPath(); ctx.moveTo(120,90); ctx.lineTo(120,150); ctx.stroke(); break;
    case 3: ctx.beginPath(); ctx.moveTo(120,100); ctx.lineTo(90,130); ctx.stroke(); break;
    case 4: ctx.beginPath(); ctx.moveTo(120,100); ctx.lineTo(150,130); ctx.stroke(); break;
    case 5: ctx.beginPath(); ctx.moveTo(120,150); ctx.lineTo(90,190); ctx.stroke(); break;
    case 6: ctx.beginPath(); ctx.moveTo(120,150); ctx.lineTo(150,190); ctx.stroke(); break;
  }
}

// gerar botões na ordem do teclado
function createLetterButtons() {
  lettersEl.innerHTML = "";
  KEYS.forEach(letter => {
    const button = document.createElement("button");
    button.textContent = letter;
    button.addEventListener("click", guessLetter);
    lettersEl.appendChild(button);
  });
}

// mostrar palavra
function updateWord() {
  const display = WORD.split("").map(l => guessed.includes(l) ? l : "_").join(" ");
  wordEl.textContent = display;

  // verifica se venceu
  if(!display.includes("_")){
    messageEl.textContent = "🎉 Parabéns! Você venceu!";
    messageEl.style.color = "lightgreen";
    lettersEl.querySelectorAll("button").forEach(b => b.disabled = true);

    // redireciona para a tela final após 1s
    setTimeout(() => {
      window.location.href = "final.html";
    }, 1000);
  }
}

// chute da letra
function guessLetter(e){
  const letter = e.target.textContent;
  e.target.disabled = true;

  if(WORD.includes(letter)){
    guessed.push(letter);
    e.target.classList.add("correct"); // letra correta verde
  } else {
    mistakes++;
    drawPart(mistakes);
    e.target.classList.add("wrong"); // letra errada cinza

    if(mistakes >= maxMistakes){
      messageEl.textContent = "💀 Você perdeu! Reiniciando...";
      messageEl.style.color = "red";
      setTimeout(init, 2000);
    }
  }

  updateWord();
}

// reiniciar
restartBtn.addEventListener("click", init);

function init(){
  guessed = [];
  mistakes = 0;
  messageEl.textContent = "";
  ctx.clearRect(0,0,canvas.width,canvas.height);
  drawBase();
  createLetterButtons();
  updateWord();
}

// inicializa
init();
