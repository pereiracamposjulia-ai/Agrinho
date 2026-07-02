/* =========================================================
   AGRO FORTE, FUTURO SUSTENTÁVEL - Agrinho 2026
   JavaScript: menu, animações, contadores, quiz e formulário
   ========================================================= */

/* Espera todo o HTML carregar antes de rodar o código */
document.addEventListener("DOMContentLoaded", function () {

  /* =========================================================
     1. MENU RESPONSIVO (abrir/fechar no celular)
     ========================================================= */
  const menuBotao = document.getElementById("menu-botao");
  const navegacao = document.getElementById("navegacao");

  menuBotao.addEventListener("click", function () {
    // alterna as classes que o CSS usa para mostrar/esconder
    navegacao.classList.toggle("aberto");
    menuBotao.classList.toggle("ativo");

    // acessibilidade: informa se o menu está aberto
    const aberto = navegacao.classList.contains("aberto");
    menuBotao.setAttribute("aria-expanded", aberto);
    menuBotao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });

  // fecha o menu ao clicar em um link (bom no celular)
  const linksMenu = document.querySelectorAll(".menu a");
  linksMenu.forEach(function (link) {
    link.addEventListener("click", function () {
      navegacao.classList.remove("aberto");
      menuBotao.classList.remove("ativo");
      menuBotao.setAttribute("aria-expanded", "false");
    });
  });


  /* =========================================================
     2. CABEÇALHO MUDA DE COR AO ROLAR A PÁGINA
     ========================================================= */
  const cabecalho = document.querySelector(".cabecalho");
  const botaoTopo = document.getElementById("voltar-topo");

  window.addEventListener("scroll", function () {
    // adiciona sombra/fundo mais forte no cabeçalho
    if (window.scrollY > 50) {
      cabecalho.classList.add("rolado");
    } else {
      cabecalho.classList.remove("rolado");
    }

    // mostra ou esconde o botão de voltar ao topo
    if (window.scrollY > 400) {
      botaoTopo.classList.add("visivel");
    } else {
      botaoTopo.classList.remove("visivel");
    }
  });


  /* =========================================================
     3. BOTÃO VOLTAR AO TOPO
     ========================================================= */
  botaoTopo.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });


  /* =========================================================
     4. ANIMAÇÃO DE ENTRADA AO ROLAR (Intersection Observer)
     Adiciona a classe .animar nas seções e revela quando aparecem
     ========================================================= */
  const elementosParaAnimar = document.querySelectorAll(
    ".cartao, .pratica, .destaque, .contador, .curiosidades, .quiz, .formulario, .citacao, .secao-titulo, .secao-intro"
  );

  // prepara os elementos com a classe de animação
  elementosParaAnimar.forEach(function (elemento) {
    elemento.classList.add("animar");
  });

  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        // para de observar depois de animar (melhora o desempenho)
        observador.unobserve(entrada.target);
      }
    });
  }, {
    threshold: 0.15 // dispara quando 15% do elemento aparece
  });

  elementosParaAnimar.forEach(function (elemento) {
    observador.observe(elemento);
  });


  /* =========================================================
     5. CONTADORES ANIMADOS (números sobem até o valor final)
     ========================================================= */
  const contadores = document.querySelectorAll(".contador-numero");
  let contadoresIniciados = false;

  function animarContadores() {
    contadores.forEach(function (contador) {
      const alvo = parseInt(contador.getAttribute("data-alvo"), 10);
      let atual = 0;
      // quantos passos até chegar no alvo (mais suave)
      const incremento = Math.max(1, Math.ceil(alvo / 60));

      const intervalo = setInterval(function () {
        atual += incremento;
        if (atual >= alvo) {
          contador.textContent = alvo;
          clearInterval(intervalo);
        } else {
          contador.textContent = atual;
        }
      }, 25);
    });
  }

  // observa a seção de dados para iniciar os contadores só quando aparecer
  const secaoDados = document.getElementById("dados");
  if (secaoDados) {
    const observadorDados = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting && !contadoresIniciados) {
          contadoresIniciados = true;
          animarContadores();
          observadorDados.unobserve(secaoDados);
        }
      });
    }, { threshold: 0.3 });

    observadorDados.observe(secaoDados);
  }


  /* =========================================================
     6. QUIZ INTERATIVO
     ========================================================= */
  const perguntas = [
    {
      pergunta: "O que significa o tema 'Agro Forte, Futuro Sustentável'?",
      opcoes: [
        "Produzir o máximo possível sem se preocupar com a natureza",
        "Produzir alimentos sem esgotar os recursos naturais e cuidando das pessoas",
        "Parar de produzir para proteger o meio ambiente",
        "Usar apenas máquinas e nenhum trabalhador"
      ],
      correta: 1
    },
    {
      pergunta: "Quais são os três pilares (tripé) da sustentabilidade?",
      opcoes: [
        "Água, terra e ar",
        "Plantar, colher e vender",
        "Econômico, ambiental e social",
        "Sol, chuva e vento"
      ],
      correta: 2
    },
    {
      pergunta: "O que é a técnica do plantio direto, da qual o Paraná foi pioneiro?",
      opcoes: [
        "Plantar sobre a palha da colheita anterior, sem revirar o solo",
        "Plantar somente à noite",
        "Usar apenas sementes importadas",
        "Revirar todo o solo antes de plantar"
      ],
      correta: 0
    },
    {
      pergunta: "Qual destas é uma prática sustentável no campo?",
      opcoes: [
        "Desmatar as matas ao redor dos rios",
        "Usar muito veneno em toda a lavoura",
        "Controle biológico de pragas com insetos benéficos",
        "Desperdiçar água na irrigação"
      ],
      correta: 2
    },
    {
      pergunta: "Como a tecnologia (drones e sensores) ajuda a sustentabilidade?",
      opcoes: [
        "Aumentando o desperdício de recursos",
        "Aplicando produtos só onde é necessário, evitando desperdício",
        "Substituindo a chuva",
        "Deixando a produção mais poluente"
      ],
      correta: 1
    },
    {
      pergunta: "Por que a agricultura familiar é tão importante?",
      opcoes: [
        "Produz grande parte dos alimentos que chegam à nossa mesa",
        "Não tem nenhuma importância para o país",
        "Só produz para exportação",
        "Não gera empregos"
      ],
      correta: 0
    }
  ];

  const perguntaTexto = document.getElementById("pergunta-texto");
  const opcoesContainer = document.getElementById("quiz-opcoes");
  const resultado = document.getElementById("quiz-resultado");
  const botaoProxima = document.getElementById("quiz-proxima");

  let perguntaAtual = 0;
  let acertos = 0;
  let respondeu = false;

  // mostra a pergunta atual na tela
  function mostrarPergunta() {
    respondeu = false;
    resultado.textContent = "";
    botaoProxima.style.display = "none";

    const p = perguntas[perguntaAtual];
    perguntaTexto.textContent = "Pergunta " + (perguntaAtual + 1) + " de " + perguntas.length + ": " + p.pergunta;

    // limpa as opções antigas
    opcoesContainer.innerHTML = "";

    // cria um botão para cada opção
    p.opcoes.forEach(function (textoOpcao, indice) {
      const botao = document.createElement("button");
      botao.className = "quiz-opcao";
      botao.textContent = textoOpcao;
      botao.addEventListener("click", function () {
        responder(indice, botao);
      });
      opcoesContainer.appendChild(botao);
    });
  }

  // verifica se a resposta está certa ou errada
  function responder(indiceEscolhido, botaoClicado) {
    if (respondeu) return; // impede responder duas vezes
    respondeu = true;

    const p = perguntas[perguntaAtual];
    const todosBotoes = opcoesContainer.querySelectorAll(".quiz-opcao");

    // marca a opção correta e a escolhida
    todosBotoes.forEach(function (botao, indice) {
      botao.disabled = true;
      if (indice === p.correta) {
        botao.classList.add("correta");
      }
    });

    if (indiceEscolhido === p.correta) {
      acertos++;
      resultado.textContent = "Muito bem! Resposta correta.";
      resultado.style.color = "var(--verde)";
    } else {
      botaoClicado.classList.add("errada");
      resultado.textContent = "Ops! A resposta certa está destacada em verde.";
      resultado.style.color = "#ff9c9c";
    }

    // mostra o botão de próxima (ou de ver resultado)
    botaoProxima.style.display = "inline-block";
    botaoProxima.textContent =
      perguntaAtual === perguntas.length - 1 ? "Ver resultado final" : "Próxima pergunta";
  }

  // avança para a próxima pergunta ou mostra o resultado final
  botaoProxima.addEventListener("click", function () {
    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
      mostrarPergunta();
    } else {
      mostrarResultadoFinal();
    }
  });

  // exibe a pontuação final com uma mensagem
  function mostrarResultadoFinal() {
    perguntaTexto.textContent = "Quiz finalizado!";
    opcoesContainer.innerHTML = "";
    botaoProxima.style.display = "none";

    let mensagem = "";
    if (acertos === perguntas.length) {
      mensagem = "Perfeito! Você acertou todas! Você é um expert no agro sustentável!";
    } else if (acertos >= perguntas.length / 2) {
      mensagem = "Muito bom! Você já entende bastante sobre o tema.";
    } else {
      mensagem = "Continue estudando! Reveja o site e tente novamente.";
    }

    resultado.style.color = "var(--dourado)";
    resultado.innerHTML =
      "Você acertou <strong>" + acertos + "</strong> de <strong>" +
      perguntas.length + "</strong> perguntas.<br>" + mensagem;

    // cria um botão para refazer o quiz
    const botaoRefazer = document.createElement("button");
    botaoRefazer.className = "botao botao-principal";
    botaoRefazer.textContent = "Refazer o quiz";
    botaoRefazer.style.marginTop = "1.5rem";
    botaoRefazer.addEventListener("click", reiniciarQuiz);
    opcoesContainer.appendChild(botaoRefazer);
  }

  // zera tudo para começar o quiz de novo
  function reiniciarQuiz() {
    perguntaAtual = 0;
    acertos = 0;
    resultado.textContent = "";
    mostrarPergunta();
  }

  // inicia o quiz assim que a página carrega
  if (perguntaTexto) {
    mostrarPergunta();
  }


  /* =========================================================
     7. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
     ========================================================= */
  const formulario = document.getElementById("formulario-contato");
  const aviso = document.getElementById("formulario-aviso");

  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault(); // impede o envio real (não temos servidor)

      const nome = document.getElementById("nome").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensagem = document.getElementById("mensagem").value.trim();

      // verificação simples de e-mail
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (nome === "" || email === "" || mensagem === "") {
        aviso.textContent = "Por favor, preencha todos os campos.";
        aviso.style.color = "#ff9c9c";
        return;
      }

      if (!emailValido) {
        aviso.textContent = "Digite um e-mail válido.";
        aviso.style.color = "#ff9c9c";
        return;
      }

      // tudo certo: mostra mensagem de sucesso
      aviso.textContent = "Mensagem enviada com sucesso, " + nome + "! Obrigado pelo contato.";
      aviso.style.color = "var(--verde)";
      formulario.reset();

      // limpa o aviso depois de alguns segundos
      setTimeout(function () {
        aviso.textContent = "";
      }, 6000);
    });
  }


  /* =========================================================
     8. MENSAGEM DE BOAS-VINDAS NO CONSOLE (opcional)
     ========================================================= */
  console.log("%cAgro Forte, Futuro Sustentável - Agrinho 2026", "color: #3ddc84; font-size: 16px; font-weight: bold;");
  console.log("Site carregado com sucesso! Boa sorte no concurso!");

});
