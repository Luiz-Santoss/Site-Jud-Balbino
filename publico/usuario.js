// Preenche a página de perfil.
(async function () {
  try {
    const dados = await (await fetch("/api/sessao")).json();
    if (!dados.logado) {
      window.location.href = "/Login.html";
      return;
    }
    const campos = {
      nome: [
        "#usuario-nome",
        "#usuario-topbar-nome",
        "#usuario-boas-nome",
        "#usuario-info-nome",
      ],
      email: ["#usuario-email", "#usuario-info-email"],
      tipo: ["#usuario-tipo", "#usuario-info-tipo"],
    };
    for (const [chave, seletores] of Object.entries(campos)) {
      for (const seletor of seletores) {
        document.querySelector(seletor).textContent =
          dados[chave] || "Não informado";
      }
    }
  } catch (erro) {
    console.error("Erro ao carregar o perfil:", erro);
  }
})();
