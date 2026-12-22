// ========================================
// LOGIN — JUDÔ BALBINO
// ========================================

// ========================================
// ELEMENTOS
// ========================================

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const emailInput = document.getElementById("email");

const loginForm = document.querySelector(".login-form");
const loginButton = document.querySelector(".login-button");

// ========================================
// CRIAR MENSAGEM DE ERRO
// ========================================

function criarMensagemErro(input, mensagem) {
  const grupo = input.closest(".input-group");

  if (!grupo) {
    return;
  }

  let mensagemErro = grupo.querySelector(".field-error");

  if (!mensagemErro) {
    mensagemErro = document.createElement("span");

    mensagemErro.className = "field-error";

    grupo.appendChild(mensagemErro);
  }

  mensagemErro.textContent = mensagem;

  mensagemErro.classList.add("visible");
}

// ========================================
// REMOVER MENSAGEM DE ERRO
// ========================================

function removerMensagemErro(input) {
  const grupo = input.closest(".input-group");

  if (!grupo) {
    return;
  }

  const mensagemErro = grupo.querySelector(".field-error");

  if (mensagemErro) {
    mensagemErro.classList.remove("visible");
  }
}

// ========================================
// MOSTRAR / OCULTAR SENHA
// ========================================

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";

  togglePassword.textContent = isPassword ? "🙈" : "👁";

  togglePassword.setAttribute(
    "aria-label",
    isPassword ? "Ocultar senha" : "Mostrar senha",
  );

  togglePassword.animate(
    [
      {
        transform: "translateY(-50%) scale(0.85)",
        opacity: "0.5",
      },
      {
        transform: "translateY(-50%) scale(1.12)",
        opacity: "1",
      },
      {
        transform: "translateY(-50%) scale(1)",
        opacity: "1",
      },
    ],
    {
      duration: 220,
      easing: "ease-out",
    },
  );
});

// ========================================
// VALIDAÇÃO DO E-MAIL
// ========================================

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ========================================
// ATUALIZAR ESTADO DO CAMPO
// ========================================

function atualizarCampo(input) {
  const grupo = input.closest(".input-group");

  if (!grupo) {
    return;
  }

  grupo.classList.remove("field-valid", "field-invalid");

  if (input.value.trim() === "") {
    removerMensagemErro(input);

    return;
  }

  if (input.id === "email") {
    if (emailValido(input.value.trim())) {
      grupo.classList.add("field-valid");

      removerMensagemErro(input);
    } else {
      grupo.classList.add("field-invalid");
    }

    return;
  }

  if (input.id === "password") {
    if (input.value.length >= 1) {
      grupo.classList.add("field-valid");

      removerMensagemErro(input);
    } else {
      grupo.classList.add("field-invalid");
    }
  }
}

// ========================================
// E-MAIL — DIGITAÇÃO
// ========================================

emailInput.addEventListener("input", () => {
  atualizarCampo(emailInput);

  if (emailValido(emailInput.value.trim())) {
    removerMensagemErro(emailInput);
  }
});

// ========================================
// SENHA — DIGITAÇÃO
// ========================================

passwordInput.addEventListener("input", () => {
  atualizarCampo(passwordInput);

  if (passwordInput.value.length > 0) {
    removerMensagemErro(passwordInput);
  }
});

// ========================================
// E-MAIL — SAIR DO CAMPO
// ========================================

emailInput.addEventListener("blur", () => {
  const email = emailInput.value.trim();

  atualizarCampo(emailInput);

  if (email === "") {
    criarMensagemErro(emailInput, "Digite seu e-mail.");

    emailInput.closest(".input-group").classList.add("field-invalid");

    return;
  }

  if (!emailValido(email)) {
    criarMensagemErro(emailInput, "Digite um e-mail válido.");

    emailInput.closest(".input-group").classList.add("field-invalid");

    return;
  }

  removerMensagemErro(emailInput);
});

// ========================================
// SENHA — SAIR DO CAMPO
// ========================================

passwordInput.addEventListener("blur", () => {
  atualizarCampo(passwordInput);

  if (passwordInput.value.length === 0) {
    criarMensagemErro(passwordInput, "Digite sua senha.");

    passwordInput.closest(".input-group").classList.add("field-invalid");

    return;
  }

  removerMensagemErro(passwordInput);
});

// ========================================
// ESTADO NORMAL DO BOTÃO
// ========================================

function restaurarBotao() {
  loginButton.classList.remove("loading");

  loginButton.textContent = loginButton.dataset.originalText || "ENTRAR";

  loginButton.disabled = false;
}

// ========================================
// LOGIN
// ========================================

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  let formularioValido = true;

  // ========================================
  // VALIDAR E-MAIL
  // ========================================

  if (email === "") {
    criarMensagemErro(emailInput, "Digite seu e-mail.");

    emailInput.closest(".input-group").classList.add("field-invalid");

    formularioValido = false;
  } else if (!emailValido(email)) {
    criarMensagemErro(emailInput, "Digite um e-mail válido.");

    emailInput.closest(".input-group").classList.add("field-invalid");

    formularioValido = false;
  } else {
    emailInput.closest(".input-group").classList.remove("field-invalid");

    emailInput.closest(".input-group").classList.add("field-valid");

    removerMensagemErro(emailInput);
  }

  // ========================================
  // VALIDAR SENHA
  // ========================================

  if (password.length === 0) {
    criarMensagemErro(passwordInput, "Digite sua senha.");

    passwordInput.closest(".input-group").classList.add("field-invalid");

    formularioValido = false;
  } else {
    passwordInput.closest(".input-group").classList.remove("field-invalid");

    passwordInput.closest(".input-group").classList.add("field-valid");

    removerMensagemErro(passwordInput);
  }

  // ========================================
  // SE EXISTIR ERRO
  // ========================================

  if (!formularioValido) {
    if (email === "" || !emailValido(email)) {
      emailInput.focus();
    } else {
      passwordInput.focus();
    }

    return;
  }

  // ========================================
  // ESTADO DE CARREGAMENTO
  // ========================================

  loginButton.classList.add("loading");

  loginButton.dataset.originalText = loginButton.textContent;

  loginButton.textContent = "ENTRANDO...";

  loginButton.disabled = true;

  // ========================================
  // ENVIAR PARA O FLASK
  // ========================================

  try {
    const resposta = await fetch("/api/login", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email: email,
        senha: password,
      }),
    });

    const dados = await resposta.json();

    // ========================================
    // LOGIN CORRETO
    // ========================================

    if (resposta.ok && dados.sucesso) {
      loginButton.classList.remove("loading");

      loginButton.textContent = "LOGIN OK ✓";

      console.log("Login realizado:", dados.mensagem);

      window.location.href = "/estudos.html";

      return;
    }

    // ========================================
    // LOGIN INCORRETO
    // ========================================

    criarMensagemErro(
      passwordInput,
      dados.mensagem || "E-mail ou senha incorretos.",
    );

    passwordInput.closest(".input-group").classList.remove("field-valid");

    passwordInput.closest(".input-group").classList.add("field-invalid");

    passwordInput.focus();

    restaurarBotao();
  } catch (erro) {
    console.error("Erro ao conectar com o servidor:", erro);

    criarMensagemErro(emailInput, "Não foi possível conectar ao servidor.");

    emailInput.closest(".input-group").classList.add("field-invalid");

    restaurarBotao();
  }
});
