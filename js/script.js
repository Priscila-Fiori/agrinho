// Botão de modo escuro
const botaoTema = document.getElementById("botaoTema");

botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("modo-escuro");

    if (document.body.classList.contains("modo-escuro")) {
        botaoTema.textContent = "Ativar modo claro";
    } else {
        botaoTema.textContent = "Ativar modo escuro";
    }
});

// Botão para aumentar fonte
const botaoFonte = document.getElementById("botaoFonte");

botaoFonte.addEventListener("click", function () {
    document.body.classList.toggle("fonte-grande");

    if (document.body.classList.contains("fonte-grande")) {
        botaoFonte.textContent = "Diminuir fonte";
    } else {
        botaoFonte.textContent = "Aumentar fonte";
    }
});

// Perguntas do quiz
const perguntas = [
    {
        pergunta: "O que é energia limpa?",
        alternativas: [
            "Energia que polui muito o meio ambiente",
            "Energia produzida com menor impacto ambiental",
            "Energia usada apenas nas cidades"
        ],
        correta: "Energia produzida com menor impacto ambiental"
    },
    {
        pergunta: "Qual destas é uma fonte de energia renovável?",
        alternativas: [
            "Petróleo",
            "Carvão mineral",
            "Energia solar"
        ],
        correta: "Energia solar"
    },
    {
        pergunta: "Aproximadamente quanto da energia produzida no Paraná vem de fontes renováveis?",
        alternativas: [
            "25%",
            "60%",
            "98%"
        ],
        correta: "98%"
    }
];

let perguntaAtual = 0;
let pontos = 0;

const perguntaElemento = document.getElementById("pergunta");
const alternativasElemento = document.getElementById("alternativas");
const resultadoQuiz = document.getElementById("resultadoQuiz");
const pontuacaoElemento = document.getElementById("pontuacao");
const botaoIniciar = document.getElementById("botaoIniciar");

botaoIniciar.addEventListener("click", iniciarQuiz);

function iniciarQuiz() {
    perguntaAtual = 0;
    pontos = 0;
    pontuacaoElemento.textContent = "Pontuação: 0";
    resultadoQuiz.textContent = "";
    botaoIniciar.style.display = "none";
    mostrarPergunta();
}

function mostrarPergunta() {
    alternativasElemento.innerHTML = "";

    if (perguntaAtual >= perguntas.length) {
        finalizarQuiz();
        return;
    }

    const questao = perguntas[perguntaAtual];
    perguntaElemento.textContent = questao.pergunta;

    questao.alternativas.forEach(function (alternativa) {
        const botao = document.createElement("button");
        botao.textContent = alternativa;
        botao.classList.add("alternativa");

        botao.addEventListener("click", function () {
            verificarResposta(alternativa);
        });

        alternativasElemento.appendChild(botao);
    });
}

function verificarResposta(respostaEscolhida) {
    const questao = perguntas[perguntaAtual];

    if (respostaEscolhida === questao.correta) {
        pontos++;
        resultadoQuiz.textContent = "Resposta correta!";
    } else {
        resultadoQuiz.textContent = "Resposta incorreta. A resposta correta era: " + questao.correta;
    }

    pontuacaoElemento.textContent = "Pontuação: " + pontos;
    perguntaAtual++;

    setTimeout(function () {
        resultadoQuiz.textContent = "";
        mostrarPergunta();
    }, 1500);
}

function finalizarQuiz() {
    perguntaElemento.textContent = "Quiz finalizado!";
    alternativasElemento.innerHTML = "";
    resultadoQuiz.textContent = "Você acertou " + pontos + " de " + perguntas.length + " perguntas.";
    botaoIniciar.textContent = "Refazer quiz";
    botaoIniciar.style.display = "inline-block";
}