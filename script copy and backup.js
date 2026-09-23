// =========================================================
// PROJETO DE JUDÔ BALBINO
// JAVASCRIPT PRINCIPAL
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  console.log("SCRIPT.JS FUNCIONANDO!");

  // =======================================================
  // FUNÇÕES UTILITÁRIAS
  // =======================================================

  function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);

    if (classe) {
      elemento.className = classe;
    }

    if (texto !== undefined) {
      elemento.textContent = texto;
    }

    return elemento;
  }

  function formatarNumero(numero) {
    return String(numero).padStart(2, "0");
  }

  // =======================================================
  // MENU MOBILE
  // =======================================================

  const botaoMenu = document.querySelector(".menu-mobile");
  const menu = document.querySelector(".menu");

  if (botaoMenu && menu) {
    function abrirMenu() {
      menu.classList.add("menu-aberto");

      botaoMenu.setAttribute("aria-expanded", "true");
      botaoMenu.setAttribute("aria-label", "Fechar menu");

      botaoMenu.innerHTML = '<span aria-hidden="true">✕</span>';
    }

    function fecharMenu() {
      menu.classList.remove("menu-aberto");

      botaoMenu.setAttribute("aria-expanded", "false");
      botaoMenu.setAttribute("aria-label", "Abrir menu");

      botaoMenu.innerHTML = '<span aria-hidden="true">☰</span>';
    }

    botaoMenu.addEventListener("click", function (evento) {
      evento.stopPropagation();

      if (menu.classList.contains("menu-aberto")) {
        fecharMenu();
      } else {
        abrirMenu();
      }
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("click", function (evento) {
      if (
        menu.classList.contains("menu-aberto") &&
        !menu.contains(evento.target) &&
        !botaoMenu.contains(evento.target)
      ) {
        fecharMenu();
      }
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") {
        fecharMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 700) {
        fecharMenu();
      }
    });
  }

  // =======================================================
  // MODO ESCURO
  // =======================================================

  const botaoTema = document.querySelector(".botao-tema");

  if (botaoTema) {
    const temaSalvo = localStorage.getItem("tema");

    function atualizarBotaoTema(modoEscuro) {
      if (modoEscuro) {
        botaoTema.innerHTML = '<span aria-hidden="true">☀️</span>';
        botaoTema.setAttribute("aria-label", "Ativar modo claro");
        botaoTema.setAttribute("title", "Modo claro");
      } else {
        botaoTema.innerHTML = '<span aria-hidden="true">🌙</span>';
        botaoTema.setAttribute("aria-label", "Ativar modo escuro");
        botaoTema.setAttribute("title", "Modo escuro");
      }
    }

    if (temaSalvo === "escuro") {
      document.body.classList.add("modo-escuro");
      atualizarBotaoTema(true);
    } else {
      atualizarBotaoTema(false);
    }

    botaoTema.addEventListener("click", function () {
      const modoEscuro = document.body.classList.toggle("modo-escuro");

      atualizarBotaoTema(modoEscuro);

      localStorage.setItem("tema", modoEscuro ? "escuro" : "claro");
    });
  }

  // =======================================================
  // SISTEMA DE AVISOS
  // =======================================================

  const mural = document.getElementById("avisos-mural");

  if (mural) {
    mural.innerHTML = "";

    const avisos = [
      {
        id: 1,
        dia: "21",
        mes: "AGO 2026",
        hora: "15:30",
        categoria: "ATUALIZAÇÃO",
        prioridade: "normal",
        titulo: "Nenhum aviso no momento",
        texto:
          "No momento não há novos comunicados ou informações importantes publicados pelo Projeto de Judô Balbino.",
        destaque: false,
        novo: false,
      },
    ];

    const controle = criarElemento("div", "avisos-controle");

    const resumo = criarElemento("div", "avisos-resumo");

    const contador = criarElemento("strong", "avisos-contador");

    resumo.appendChild(contador);

    const filtros = criarElemento("div", "avisos-filtros");

    const categorias = [
      {
        nome: "TODOS",
        valor: "todos",
      },
      {
        nome: "TREINOS",
        valor: "TREINO",
      },
      {
        nome: "EVENTOS",
        valor: "EVENTO",
      },
      {
        nome: "IMPORTANTES",
        valor: "IMPORTANTE",
      },
      {
        nome: "ATUALIZAÇÕES",
        valor: "ATUALIZAÇÃO",
      },
    ];

    let filtroAtual = "todos";

    categorias.forEach(function (categoria, indice) {
      const botao = criarElemento("button", "aviso-filtro", categoria.nome);

      botao.type = "button";
      botao.dataset.filtro = categoria.valor;

      if (indice === 0) {
        botao.classList.add("ativo");
      }

      botao.addEventListener("click", function () {
        filtroAtual = categoria.valor;

        filtros.querySelectorAll(".aviso-filtro").forEach(function (item) {
          item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        renderizarAvisos();
      });

      filtros.appendChild(botao);
    });

    controle.appendChild(resumo);
    controle.appendChild(filtros);

    mural.appendChild(controle);

    // -----------------------------------------------------
    // RELÓGIO
    // -----------------------------------------------------

    const relogio = criarElemento("div", "aviso-relogio");

    const horaAtual = criarElemento("strong");

    const legenda = criarElemento("span", null, "HORÁRIO ATUAL");

    relogio.appendChild(horaAtual);
    relogio.appendChild(legenda);

    function atualizarHora() {
      const agora = new Date();

      horaAtual.textContent =
        `${formatarNumero(agora.getHours())}:` +
        `${formatarNumero(agora.getMinutes())}:` +
        `${formatarNumero(agora.getSeconds())}`;
    }

    atualizarHora();

    setInterval(atualizarHora, 1000);

    mural.appendChild(relogio);

    // -----------------------------------------------------
    // ORDENAÇÃO
    // -----------------------------------------------------

    function ordenarAvisos(lista) {
      const prioridade = {
        alta: 1,
        media: 2,
        normal: 3,
      };

      return [...lista].sort(function (a, b) {
        if (a.destaque !== b.destaque) {
          return a.destaque ? -1 : 1;
        }

        if (a.novo !== b.novo) {
          return a.novo ? -1 : 1;
        }

        return (
          (prioridade[a.prioridade] || 3) - (prioridade[b.prioridade] || 3)
        );
      });
    }

    // -----------------------------------------------------
    // CRIAR AVISO
    // -----------------------------------------------------

    function criarAviso(aviso, indice) {
      const card = criarElemento("article", "aviso-card animar-ao-rolar");

      card.dataset.id = aviso.id;
      card.dataset.prioridade = aviso.prioridade;
      card.dataset.categoria = aviso.categoria;

      if (aviso.destaque) {
        card.classList.add("aviso-destaque");
      }

      if (aviso.novo) {
        card.classList.add("aviso-novo-card");
      }

      const data = criarElemento("div", "aviso-data");

      data.appendChild(criarElemento("strong", null, aviso.dia));

      data.appendChild(criarElemento("span", null, aviso.mes));

      const info = criarElemento("div", "aviso-info");

      const statusArea = criarElemento("div", "aviso-status-area");

      statusArea.appendChild(
        criarElemento("span", "aviso-status", aviso.categoria),
      );

      if (aviso.novo) {
        statusArea.appendChild(criarElemento("span", "aviso-novo", "NOVO"));
      }

      if (aviso.destaque) {
        statusArea.appendChild(
          criarElemento("span", "aviso-destaque-tag", "DESTAQUE"),
        );
      }

      if (aviso.prioridade === "alta") {
        statusArea.appendChild(
          criarElemento("span", "aviso-prioridade", "IMPORTANTE"),
        );
      }

      if (aviso.hora) {
        statusArea.appendChild(
          criarElemento("span", "aviso-hora", `Publicado às ${aviso.hora}`),
        );
      }

      const titulo = criarElemento("h3", null, aviso.titulo);

      const texto = criarElemento("p", "aviso-texto", aviso.texto);

      info.appendChild(statusArea);
      info.appendChild(titulo);
      info.appendChild(texto);

      if (aviso.texto.length > 180) {
        texto.classList.add("aviso-texto-reduzido");

        const botaoMais = criarElemento("button", "aviso-ler-mais", "Ler mais");

        botaoMais.type = "button";

        botaoMais.addEventListener("click", function () {
          const aberto = texto.classList.toggle("aviso-texto-aberto");

          botaoMais.textContent = aberto ? "Ler menos" : "Ler mais";
        });

        info.appendChild(botaoMais);
      }

      card.appendChild(data);
      card.appendChild(info);

      setTimeout(
        function () {
          card.classList.add("visivel");
        },
        80 + indice * 100,
      );

      return card;
    }

    // -----------------------------------------------------
    // RENDERIZAR AVISOS
    // -----------------------------------------------------

    function renderizarAvisos() {
      mural
        .querySelectorAll(".aviso-card, .avisos-vazio")
        .forEach(function (elemento) {
          elemento.remove();
        });

      let lista = ordenarAvisos(avisos);

      if (filtroAtual !== "todos") {
        lista = lista.filter(function (aviso) {
          return aviso.categoria === filtroAtual;
        });
      }

      const total = lista.length;

      const novos = lista.filter(function (aviso) {
        return aviso.novo;
      }).length;

      if (total === 0) {
        contador.textContent = "Nenhum aviso encontrado.";
      } else if (novos > 0) {
        contador.textContent =
          `${total} aviso${total !== 1 ? "s" : ""} • ` +
          `${novos} novo${novos !== 1 ? "s" : ""}`;
      } else {
        contador.textContent =
          `${total} aviso${total !== 1 ? "s" : ""} ` +
          `publicado${total !== 1 ? "s" : ""}`;
      }

      if (lista.length === 0) {
        const vazio = criarElemento("div", "avisos-vazio");

        vazio.innerHTML = `
          <div class="avisos-vazio-icone">🔔</div>

          <strong>Nenhum aviso encontrado</strong>

          <p>
            Não existem comunicados
            nesta categoria no momento.
          </p>
        `;

        mural.appendChild(vazio);

        return;
      }

      lista.forEach(function (aviso, indice) {
        mural.appendChild(criarAviso(aviso, indice));
      });
    }

    renderizarAvisos();

    console.log(`MURAL FUNCIONOU! ${avisos.length} aviso(s) carregado(s).`);
  }

  // =======================================================
  // AGENDA DE EVENTOS
  // =======================================================

  const eventosLista = document.getElementById("eventos-lista");

  if (eventosLista) {
    const eventos = [
      {
        id: 1,
        data: "2026-08-22",
        dia: "22",
        mes: "AGO",
        ano: "2026",
        categoria: "treino",
        categoriaNome: "TREINO",
        titulo: "Treino misto",
        descricao:
          "Treino especial reunindo as turmas do projeto para uma manhã de judô.",
        horario: "09h30 — 11h30",
        horaInicio: "09:30",
        local: "Projeto de Judô Balbino",
        destaque: true,
      },

      {
        id: 2,
        data: "2026-09-05",
        dia: "05",
        mes: "SET",
        ano: "2026",
        categoria: "exame",
        categoriaNome: "EXAME",
        titulo: "Exame de faixa",
        descricao: "Avaliação dos alunos para progressão de graduação.",
        horario: "08h30",
        horaInicio: "08:30",
        local: "Projeto de Judô Balbino",
        destaque: false,
      },

      {
        id: 3,
        data: "2026-09-19",
        dia: "19",
        mes: "SET",
        ano: "2026",
        categoria: "competicao",
        categoriaNome: "COMPETIÇÃO",
        titulo: "Competição de judô",
        descricao: "Participação dos alunos em evento competitivo.",
        horario: "08h00",
        horaInicio: "08:00",
        local: "A definir",
        destaque: false,
      },
    ];

    function obterDataEvento(evento) {
      const [ano, mes, dia] = evento.data.split("-").map(Number);

      const [hora, minuto] = evento.horaInicio.split(":").map(Number);

      return new Date(ano, mes - 1, dia, hora, minuto, 0);
    }

    function calcularDias(dataEvento) {
      const agora = new Date();

      const hoje = new Date(
        agora.getFullYear(),
        agora.getMonth(),
        agora.getDate(),
      );

      const evento = new Date(
        dataEvento.getFullYear(),
        dataEvento.getMonth(),
        dataEvento.getDate(),
      );

      const diferenca = evento.getTime() - hoje.getTime();

      return Math.round(diferenca / (1000 * 60 * 60 * 24));
    }

    function obterTextoContagem(dataEvento) {
      const dias = calcularDias(dataEvento);

      if (dias === 0) return "HOJE";
      if (dias === 1) return "AMANHÃ";
      if (dias > 1) return `EM ${dias} DIAS`;

      return "ENCERRADO";
    }

    function obterProximoEvento() {
      const agora = new Date();

      const futuros = eventos
        .map(function (evento) {
          return {
            evento: evento,
            data: obterDataEvento(evento),
          };
        })
        .filter(function (item) {
          return item.data >= agora;
        })
        .sort(function (a, b) {
          return a.data - b.data;
        });

      return futuros.length > 0 ? futuros[0] : null;
    }

    function obterContagemRegressiva(dataEvento) {
      const agora = new Date();

      const diferenca = dataEvento.getTime() - agora.getTime();

      if (diferenca <= 0) {
        return null;
      }

      const segundosTotais = Math.floor(diferenca / 1000);

      return {
        dias: Math.floor(segundosTotais / 86400),
        horas: Math.floor((segundosTotais % 86400) / 3600),
        minutos: Math.floor((segundosTotais % 3600) / 60),
        segundos: segundosTotais % 60,
      };
    }

    let intervaloContagem = null;

    function atualizarResumo() {
      if (intervaloContagem) {
        clearInterval(intervaloContagem);
        intervaloContagem = null;
      }

      const existente = document.querySelector(".eventos-proximo-resumo");

      if (existente) {
        existente.remove();
      }

      const proximo = obterProximoEvento();

      if (!proximo) return;

      const resumo = criarElemento("div", "eventos-proximo-resumo");

      resumo.innerHTML = `
        <div class="eventos-proximo-info">
          <span>PRÓXIMO EVENTO</span>
          <strong>${proximo.evento.titulo}</strong>
        </div>

        <div
          class="eventos-contagem-regressiva"
          aria-live="polite"
        >
          <div class="contagem-bloco">
            <strong class="contagem-dias">00</strong>
            <span>DIAS</span>
          </div>

          <div class="contagem-separador">:</div>

          <div class="contagem-bloco">
            <strong class="contagem-horas">00</strong>
            <span>HORAS</span>
          </div>

          <div class="contagem-separador">:</div>

          <div class="contagem-bloco">
            <strong class="contagem-minutos">00</strong>
            <span>MIN</span>
          </div>

          <div class="contagem-separador">:</div>

          <div class="contagem-bloco">
            <strong class="contagem-segundos">00</strong>
            <span>SEG</span>
          </div>
        </div>
      `;

      eventosLista.parentNode.insertBefore(resumo, eventosLista);

      const elementoDias = resumo.querySelector(".contagem-dias");

      const elementoHoras = resumo.querySelector(".contagem-horas");

      const elementoMinutos = resumo.querySelector(".contagem-minutos");

      const elementoSegundos = resumo.querySelector(".contagem-segundos");

      function atualizarContagem() {
        const contagem = obterContagemRegressiva(proximo.data);

        if (!contagem) {
          resumo.innerHTML = `
            <div class="eventos-proximo-info">
              <span>PRÓXIMO EVENTO</span>
              <strong>${proximo.evento.titulo}</strong>
            </div>

            <div
              class="eventos-evento-agora"
              aria-live="polite"
            >
              EVENTO ACONTECENDO AGORA
            </div>
          `;

          clearInterval(intervaloContagem);
          intervaloContagem = null;

          setTimeout(function () {
            atualizarResumo();
            renderizarEventos(obterFiltroEventoAtual());
          }, 60000);

          return;
        }

        elementoDias.textContent = formatarNumero(contagem.dias);

        elementoHoras.textContent = formatarNumero(contagem.horas);

        elementoMinutos.textContent = formatarNumero(contagem.minutos);

        elementoSegundos.textContent = formatarNumero(contagem.segundos);
      }

      atualizarContagem();

      intervaloContagem = setInterval(atualizarContagem, 1000);
    }

    function criarEvento(evento, indice, proximoId) {
      const card = criarElemento("article", "evento-card animar-ao-rolar");

      card.dataset.categoria = evento.categoria;

      const dataEvento = obterDataEvento(evento);

      const ehProximo = evento.id === proximoId;

      if (ehProximo) {
        card.classList.add("evento-proximo");
      }

      if (evento.destaque) {
        card.classList.add("evento-destaque-card");
      }

      const data = criarElemento("div", "evento-data");

      data.appendChild(criarElemento("strong", null, evento.dia));

      data.appendChild(
        criarElemento("span", null, `${evento.mes} ${evento.ano}`),
      );

      const conteudo = criarElemento("div", "evento-conteudo");

      const meta = criarElemento("div", "evento-meta");

      meta.appendChild(
        criarElemento("span", "evento-categoria", evento.categoriaNome),
      );

      if (ehProximo) {
        meta.appendChild(
          criarElemento(
            "span",
            "evento-proximo-tag",
            obterTextoContagem(dataEvento),
          ),
        );
      }

      if (evento.destaque) {
        meta.appendChild(criarElemento("span", "evento-destaque", "DESTAQUE"));
      }

      const titulo = criarElemento("h3", null, evento.titulo);

      const descricao = criarElemento("p", null, evento.descricao);

      const informacoes = criarElemento("div", "evento-informacoes");

      informacoes.appendChild(
        criarElemento("span", null, `🕐 ${evento.horario}`),
      );

      informacoes.appendChild(
        criarElemento("span", null, `📍 ${evento.local}`),
      );

      conteudo.appendChild(meta);
      conteudo.appendChild(titulo);
      conteudo.appendChild(descricao);
      conteudo.appendChild(informacoes);

      const botao = criarElemento("div", "evento-botao", "→");

      botao.setAttribute("aria-hidden", "true");

      card.appendChild(data);
      card.appendChild(conteudo);
      card.appendChild(botao);

      setTimeout(
        function () {
          card.classList.add("visivel");
        },
        80 + indice * 100,
      );

      return card;
    }

    function obterFiltroEventoAtual() {
      const ativo = document.querySelector(".evento-filtro.filtro-ativo");

      return ativo?.dataset.filtro || "todos";
    }

    function renderizarEventos(filtro = "todos") {
      eventosLista.innerHTML = "";

      const agora = new Date();

      const proximo = obterProximoEvento();

      let eventosValidos = eventos.filter(function (evento) {
        return obterDataEvento(evento) >= agora;
      });

      if (filtro !== "todos") {
        eventosValidos = eventosValidos.filter(function (evento) {
          return evento.categoria === filtro;
        });
      }

      eventosValidos.sort(function (a, b) {
        return obterDataEvento(a) - obterDataEvento(b);
      });

      if (eventosValidos.length === 0) {
        const vazio = criarElemento("div", "eventos-vazio");

        vazio.innerHTML = `
          <strong>Nenhum evento encontrado</strong>

          <p>
            Não há eventos dessa categoria no momento.
          </p>
        `;

        eventosLista.appendChild(vazio);

        return;
      }

      eventosValidos.forEach(function (evento, indice) {
        eventosLista.appendChild(
          criarEvento(evento, indice, proximo ? proximo.evento.id : null),
        );
      });
    }

    const filtrosEventos = document.querySelectorAll(".evento-filtro");

    filtrosEventos.forEach(function (botao) {
      botao.addEventListener("click", function () {
        filtrosEventos.forEach(function (item) {
          item.classList.remove("filtro-ativo");
        });

        botao.classList.add("filtro-ativo");

        renderizarEventos(botao.dataset.filtro);
      });
    });

    atualizarResumo();
    renderizarEventos();

    setInterval(function () {
      atualizarResumo();

      renderizarEventos(obterFiltroEventoAtual());
    }, 60000);

    console.log(
      `AGENDA INTELIGENTE FUNCIONOU! ${eventos.length} evento(s) carregado(s).`,
    );
  }

  // =======================================================
  // SISTEMA DE ALUNOS
  // =======================================================

  const alunosLista = document.getElementById("alunos-lista");

  const alunosBusca = document.getElementById("alunos-busca");

  const alunosFaixa = document.getElementById("alunos-faixa");

  const alunosContador = document.getElementById("alunos-contador");

  if (alunosLista) {
    // =====================================================
    // BANCO DE ALUNOS
    // DADOS FICTÍCIOS PARA TESTE
    // =====================================================

    const alunos = [
      {
        id: 1,
        nome: "João Silva",
        faixa: "azul",
        faixaNome: "Azul",
        entrada: "2022",

        // STATUS CONTROLADO PELOS SENSEIS
        status: "ativo",

        historico: [
          {
            data: "2022",
            descricao: "Entrada no Projeto de Judô Balbino",
          },
          {
            data: "2024",
            descricao: "Graduação para faixa amarela",
          },
          {
            data: "2026",
            descricao: "Graduação para faixa azul",
          },
        ],
      },

      {
        id: 2,
        nome: "Maria Santos",
        faixa: "amarela",
        faixaNome: "Amarela",
        entrada: "2023",

        // STATUS CONTROLADO PELOS SENSEIS
        status: "ativo",

        historico: [
          {
            data: "2023",
            descricao: "Entrada no Projeto de Judô Balbino",
          },
          {
            data: "2025",
            descricao: "Graduação para faixa amarela",
          },
        ],
      },

      {
        id: 3,
        nome: "Pedro Oliveira",
        faixa: "verde",
        faixaNome: "Verde",
        entrada: "2020",

        // STATUS CONTROLADO PELOS SENSEIS
        status: "ativo",

        historico: [
          {
            data: "2020",
            descricao: "Entrada no Projeto de Judô Balbino",
          },
          {
            data: "2022",
            descricao: "Graduação para faixa laranja",
          },
          {
            data: "2024",
            descricao: "Graduação para faixa verde",
          },
        ],
      },

      {
        id: 4,
        nome: "Lucas Ferreira",
        faixa: "marrom",
        faixaNome: "Marrom",
        entrada: "2018",

        // STATUS CONTROLADO PELOS SENSEIS
        status: "inativo",

        historico: [
          {
            data: "2018",
            descricao: "Entrada no Projeto de Judô Balbino",
          },
          {
            data: "2021",
            descricao: "Graduação para faixa verde",
          },
          {
            data: "2023",
            descricao: "Graduação para faixa marrom",
          },
        ],
      },
    ];

    // =====================================================
    // MODAL DA FICHA
    // =====================================================

    let modalAluno = null;

    function criarModal() {
      if (document.querySelector(".aluno-modal")) {
        return document.querySelector(".aluno-modal");
      }

      const modal = document.createElement("div");

      modal.className = "aluno-modal";

      modal.innerHTML = `
        <div
          class="aluno-modal-conteudo"
          role="dialog"
          aria-modal="true"
          aria-labelledby="aluno-modal-titulo"
        >
          <button
            type="button"
            class="aluno-modal-fechar"
            aria-label="Fechar ficha do aluno"
          >
            ✕
          </button>

          <div id="aluno-modal-corpo"></div>
        </div>
      `;

      document.body.appendChild(modal);

      const botaoFechar = modal.querySelector(".aluno-modal-fechar");

      botaoFechar.addEventListener("click", fecharFichaAluno);

      modal.addEventListener("click", function (evento) {
        if (evento.target === modal) {
          fecharFichaAluno();
        }
      });

      return modal;
    }

    function fecharFichaAluno() {
      if (!modalAluno) {
        return;
      }

      modalAluno.classList.remove("aberto");

      document.body.style.overflow = "";
    }

    function abrirFichaAluno(aluno) {
      modalAluno = criarModal();

      const corpo = modalAluno.querySelector("#aluno-modal-corpo");

      const statusAtivo = aluno.status === "ativo";

      const statusTexto = statusAtivo ? "Ativo" : "Inativo";

      const statusClasse = statusAtivo
        ? "aluno-status-ativo"
        : "aluno-status-inativo";

      corpo.innerHTML = `
        <div class="aluno-modal-cabecalho">

          <div
            class="aluno-modal-avatar"
            aria-hidden="true"
          >
            🥋
          </div>

          <div>
            <h2 id="aluno-modal-titulo">
              ${aluno.nome}
            </h2>

            <p>
              Ficha do aluno
            </p>

            <span
              class="aluno-status ${statusClasse}"
            >
              ${statusAtivo ? "🟢" : "⚪"}
              ${statusTexto}
            </span>
          </div>

        </div>

        <div class="aluno-detalhes">

          <div class="aluno-detalhe">
            <span>Faixa atual</span>

            <strong>
              ${aluno.faixaNome}
            </strong>
          </div>

          <div class="aluno-detalhe">
            <span>Entrada no projeto</span>

            <strong>
              ${aluno.entrada}
            </strong>
          </div>

          <div class="aluno-detalhe">
            <span>Status</span>

            <strong>
              ${statusTexto}
            </strong>
          </div>

        </div>

        <div class="aluno-historico">

          <h3>
            Histórico de graduação
          </h3>

          <div class="aluno-historico-lista">

            ${
              aluno.historico.length > 0
                ? aluno.historico
                    .map(function (item) {
                      return `
                        <div
                          class="aluno-historico-item"
                        >

                          <strong>
                            ${item.descricao}
                          </strong>

                          <span>
                            ${item.data}
                          </span>

                        </div>
                      `;
                    })
                    .join("")
                : `
                  <div
                    class="aluno-historico-item"
                  >
                    <span>
                      Nenhum registro de graduação.
                    </span>
                  </div>
                `
            }

          </div>

        </div>

        <div class="aluno-modal-rodape">
          <span>
            Dados fictícios para teste do sistema.
          </span>
        </div>
      `;

      modalAluno.classList.add("aberto");

      document.body.style.overflow = "hidden";
    }

    // =====================================================
    // CRIAR CARD DO ALUNO
    // =====================================================

    function criarCardAluno(aluno, indice) {
      const card = criarElemento("article", "aluno-card animar-ao-rolar");

      card.dataset.id = aluno.id;
      card.dataset.faixa = aluno.faixa;

      card.setAttribute("tabindex", "0");

      card.setAttribute("role", "button");

      card.setAttribute("aria-label", `Abrir ficha de ${aluno.nome}`);

      const statusAtivo = aluno.status === "ativo";

      const statusTexto = statusAtivo ? "Ativo" : "Inativo";

      const statusClasse = statusAtivo
        ? "aluno-status-ativo"
        : "aluno-status-inativo";

      const avatar = criarElemento(
        "div",
        "aluno-avatar",
        aluno.nome.trim().charAt(0).toUpperCase(),
      );

      avatar.setAttribute("aria-hidden", "true");

      const conteudo = criarElemento("div", "aluno-conteudo");

      const nome = criarElemento("h3", "aluno-nome", aluno.nome);

      const detalhes = criarElemento("div", "aluno-detalhes");

      const faixa = criarElemento(
        "span",
        `aluno-faixa aluno-faixa-${aluno.faixa}`,
        aluno.faixaNome,
      );

      const status = criarElemento(
        "span",
        `aluno-status ${statusClasse}`,
        `${statusAtivo ? "🟢" : "⚪"} ${statusTexto}`,
      );

      detalhes.appendChild(faixa);
      detalhes.appendChild(status);

      const informacoes = criarElemento("div", "aluno-informacoes");

      informacoes.appendChild(
        criarElemento("span", null, `Desde ${aluno.entrada}`),
      );

      conteudo.appendChild(nome);
      conteudo.appendChild(detalhes);
      conteudo.appendChild(informacoes);

      const seta = criarElemento("div", "aluno-seta", "→");

      seta.setAttribute("aria-hidden", "true");

      card.appendChild(avatar);
      card.appendChild(conteudo);
      card.appendChild(seta);

      function abrirFicha() {
        abrirFichaAluno(aluno);
      }

      card.addEventListener("click", abrirFicha);

      card.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();

          abrirFicha();
        }
      });

      setTimeout(
        function () {
          card.classList.add("visivel");
        },
        80 + indice * 70,
      );

      return card;
    }

    // =====================================================
    // RENDERIZAR ALUNOS
    // =====================================================

    function renderizarAlunos() {
      const busca = alunosBusca ? alunosBusca.value.trim().toLowerCase() : "";

      const faixaSelecionada = alunosFaixa ? alunosFaixa.value : "todos";

      let resultado = alunos.filter(function (aluno) {
        const correspondeNome =
          busca === "" || aluno.nome.toLowerCase().includes(busca);

        const correspondeFaixa =
          faixaSelecionada === "todos" || aluno.faixa === faixaSelecionada;

        return correspondeNome && correspondeFaixa;
      });

      resultado.sort(function (a, b) {
        return a.nome.localeCompare(b.nome, "pt-BR");
      });

      if (alunosContador) {
        alunosContador.textContent = resultado.length;
      }

      alunosLista.innerHTML = "";

      if (resultado.length === 0) {
        const vazio = criarElemento("div", "alunos-vazio");

        vazio.innerHTML = `
          <div class="alunos-vazio-icone">
            🔎
          </div>

          <strong>
            Nenhum aluno encontrado
          </strong>

          <p>
            Tente pesquisar por outro nome
            ou selecionar outra faixa.
          </p>
        `;

        alunosLista.appendChild(vazio);

        return;
      }

      resultado.forEach(function (aluno, indice) {
        alunosLista.appendChild(criarCardAluno(aluno, indice));
      });
    }

    // =====================================================
    // PESQUISA
    // =====================================================

    if (alunosBusca) {
      alunosBusca.addEventListener("input", renderizarAlunos);
    }

    // =====================================================
    // FILTRO DE FAIXA
    // =====================================================

    if (alunosFaixa) {
      alunosFaixa.addEventListener("change", renderizarAlunos);
    }

    // =====================================================
    // FECHAR FICHA COM ESC
    // =====================================================

    document.addEventListener("keydown", function (evento) {
      if (
        evento.key === "Escape" &&
        modalAluno &&
        modalAluno.classList.contains("aberto")
      ) {
        fecharFichaAluno();
      }
    });

    // =====================================================
    // INICIALIZAÇÃO
    // =====================================================

    renderizarAlunos();

    console.log(
      `SISTEMA DE ALUNOS FUNCIONOU! ${alunos.length} aluno(s) fictício(s) carregado(s).`,
    );
  }

  // =======================================================
  // ANIMAÇÕES AO ROLAR
  // =======================================================

  const elementosAnimados = document.querySelectorAll(`
      .hero,
      .pagina-hero,
      .secao-cabecalho,
      .card-horario,
      .material-card,
      .card-sensei,
      .atalho-card,
      .aviso-card,
      .evento-card,
      .eventos-vazio,
      .videos-vazio,
      .mural-introducao,
      .mural-aviso,
      .acesso-preview,
      .frase-destaque,
      .conteudo-pagina,
      .timeline,
      .sensei-pagina,
      .contribuicao-pagina,
      .transparencia,
      .alunos-secao,
      .aluno-card,
      .alunos-vazio
    `);

  if (elementosAnimados.length > 0) {
    if (!("IntersectionObserver" in window)) {
      elementosAnimados.forEach(function (elemento) {
        elemento.classList.add("animar-ao-rolar");

        elemento.classList.add("visivel");
      });
    } else {
      const observador = new IntersectionObserver(
        function (elementos, observer) {
          elementos.forEach(function (item) {
            if (item.isIntersecting) {
              item.target.classList.add("visivel");

              observer.unobserve(item.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -40px 0px",
        },
      );

      elementosAnimados.forEach(function (elemento) {
        elemento.classList.add("animar-ao-rolar");

        observador.observe(elemento);
      });
    }
  }

  // =======================================================
  // CABEÇALHO AO ROLAR
  // =======================================================

  const cabecalho = document.querySelector(".cabecalho");

  if (cabecalho) {
    function atualizarCabecalho() {
      if (window.scrollY > 30) {
        cabecalho.classList.add("cabecalho-scrolled");
      } else {
        cabecalho.classList.remove("cabecalho-scrolled");
      }
    }

    window.addEventListener("scroll", atualizarCabecalho, {
      passive: true,
    });

    atualizarCabecalho();
  }

  // =======================================================
  // BOTÃO VOLTAR AO TOPO
  // =======================================================

  const botaoTopo = document.querySelector(".voltar-topo");

  if (botaoTopo) {
    botaoTopo.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // =======================================================
  // FINALIZAÇÃO
  // =======================================================

  console.log("TODAS AS FUNÇÕES FORAM CARREGADAS!");
});
