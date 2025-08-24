function checkPassword() {
  const input = document.getElementById("password").value.trim().toLowerCase();
  const message = document.getElementById("message");

  if (input === "alegria") { // 🔑 palavra-chave correta
    message.textContent = "✅ Parabéns! Você desbloqueou um jantar grátis onde desejar!";
    message.className = "success";

    // aguarda 2 segundos antes de redirecionar para dar tempo de ler a mensagem
    setTimeout(() => {
      window.location.href = "lista.html"; 
    }, 5000);

  } else {
    message.textContent = "❌ Palavra-chave incorreta. Tente novamente!";
    message.className = "error";
  }

  message.classList.remove("hidden");
}
