const perguntas = [
    {
        pergunta: "Quem é o protagonista de Dragon Ball?",
        opcoes: ["Naruto", "Goku", "Luffy"],
        resposta: "Goku"
    },
    {
        pergunta: "Qual herói usa o escudo de vibranium?",
        opcoes: ["Homem de Ferro", "Batman", "Capitão América"],
        resposta: "Capitão América"
    },
    {
        pergunta: "Em qual jogo aparece o personagem Kratos?",
        opcoes: ["God of War", "The Witcher", "Dark Souls"],
        resposta: "God of War"
    }
];

let indice = 0;
let pontos = 0;

const quiz = document.getElementById("quiz");
const botao = document.getElementById("proximo");
const resultado = document.getElementById("resultado");

function carregarPergunta() {
    const q = perguntas[indice];

    quiz.innerHTML = `
        <h2>${q.pergunta}</h2>
        ${q.opcoes.map(op => `<div class="opcao">${op}</div>`).join("")}
    `;

    document.querySelectorAll(".opcao").forEach(opcao => {
        opcao.addEventListener("click", () => {
            if (opcao.textContent === q.resposta) {
                opcao.classList.add("correto");
                pontos++;
            } else {
                opcao.classList.add("errado");
            }

            document.querySelectorAll(".opcao").forEach(o => {
                o.style.pointerEvents = "none";
            });
        });
    });
}

botao.addEventListener("click", () => {
    indice++;

    if (indice < perguntas.length) {
        carregarPergunta();
    } else {
        quiz.innerHTML = "";
        botao.style.display = "none";
        resultado.textContent = `Pontuação final: ${pontos}/3`;
    }
});

carregarPergunta();