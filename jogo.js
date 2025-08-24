const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
let playerX = 125;
let speedRoad = 5;   // velocidade da estrada
let speedEnemy = 10; // velocidade dos inimigos
let enemies = [];
let gameOver = false;
let score = 0;
const scoreElement = document.getElementById("score");

// número de faixas
const lanes = [0, 60, 120, 180, 240];

// movimento do jogador
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && playerX > 0) {
    playerX -= 60;
  } else if (e.key === "ArrowRight" && playerX < 240) {
    playerX += 60;
  }
  player.style.left = playerX + "px";
});

// criar inimigos
function createEnemy() {
  if (gameOver) return;

  const enemyCount = Math.random() < 0.3 ? 2 : 1;
  const usedLanes = [];

  for (let i = 0; i < enemyCount; i++) {
    const enemy = document.createElement("div");
    enemy.classList.add("enemy");

    let lane;
    do {
      lane = lanes[Math.floor(Math.random() * lanes.length)];
    } while (usedLanes.includes(lane));
    usedLanes.push(lane);

    enemy.style.left = lane + "px";
    gameArea.appendChild(enemy);
    enemies.push(enemy);
  }
}

// mover inimigos
function moveEnemies() {
  enemies.forEach((enemy, index) => {
    let top = parseInt(enemy.style.top || "-120px");
    top += speedEnemy; // aqui usamos a velocidade dos inimigos
    enemy.style.top = top + "px";

    if (top > 500) {
      enemy.remove();
      enemies.splice(index, 1);
    }

    // colisão
    const playerRect = player.getBoundingClientRect();
    const enemyRect = enemy.getBoundingClientRect();

    if (
      playerRect.left < enemyRect.right &&
      playerRect.right > enemyRect.left &&
      playerRect.top < enemyRect.bottom &&
      playerRect.bottom > enemyRect.top
    ) {
      alert("💥 Acidente! Fim do jogo!");
      gameOver = true;
      window.location.reload();
    }
  });
}

// fundo em movimento
let bgPosition = 0;

function gameLoop() {
  if (!gameOver) {
    moveEnemies();

    // mover fundo
    bgPosition += speedRoad;
    gameArea.style.backgroundPosition = `0px ${bgPosition}px`;

    // aumentar pontuação por frame
    score += 1;
    scoreElement.textContent = score;

    // verificar pontuação para redirecionar
    if (score >= 5000) {
      alert("🏁 Parabéns! Você passou de fase! Pegue seu prémio com o gostosão do seu lado");
      window.location.href = "proxima_pagina.html"; // coloque aqui a URL da próxima página
      return; // para não continuar o loop
    }

    requestAnimationFrame(gameLoop);
  }
}

setInterval(createEnemy, 1500);
gameLoop();
