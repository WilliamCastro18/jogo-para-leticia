const characters = document.querySelectorAll(".character");
const dropzones = document.querySelectorAll(".dropzone");
let dragged = null;

// arrastar personagem
characters.forEach(char => {
  char.addEventListener("dragstart", () => {
    dragged = char;
    setTimeout(() => char.style.display = "none", 0);
  });

  char.addEventListener("dragend", () => {
    dragged.style.display = "block";
    dragged = null;
  });
});

// permitir soltar nas zonas
dropzones.forEach(zone => {
  zone.addEventListener("dragover", e => {
    e.preventDefault();
    zone.classList.add("hover");
  });

  zone.addEventListener("dragleave", () => {
    zone.classList.remove("hover");
  });

  zone.addEventListener("drop", () => {
    zone.classList.remove("hover");
    if (dragged) {
      // se já tem algo, devolve para a área de personagens
      if (zone.firstChild && zone.firstChild.tagName === "IMG") {
        document.getElementById("characters").appendChild(zone.firstChild);
      }
      zone.innerHTML = "";
      zone.appendChild(dragged);
    }
  });
});

// verificar resultado
function checkList() {
  let acertos = 0;

  dropzones.forEach(zone => {
    const img = zone.querySelector("img");
    if (img) {
      const correctOrder = img.getAttribute("data-order");
      const position = zone.getAttribute("data-position");
      if (correctOrder === position) {
        acertos++;
      }
    }
  });

  const result = document.getElementById("result");
  if (acertos === dropzones.length) {
    result.textContent = `✅ Você acertou todos! Próxima fase desbloqueada!`;
    result.style.color = "lightgreen";

    // redireciona após 2 segundos
    setTimeout(() => {
      window.location.href = "fase3.html";
    }, 2000);
  } else {
    result.textContent = `❌ Você acertou ${acertos} de ${dropzones.length}. Continue tentando!`;
    result.style.color = "red";
  }
}
