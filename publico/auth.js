// ========================================
// AUTENTICAÇÃO — JUDÔ BALBINO
// ========================================

// ========================================
// LOGOUT
// ========================================

async function fazerLogout() {
  try {
    const resposta = await fetch("/api/logout", {
      method: "POST",
    });

    const dados = await resposta.json();

    if (resposta.ok && dados.sucesso) {
      window.location.href = "/Login.html";

      return;
    }

    console.error("Não foi possível fazer logout.");
  } catch (erro) {
    console.error("Erro ao realizar logout:", erro);
  }
}
