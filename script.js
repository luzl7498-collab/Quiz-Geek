const quiz = [
  {
    pergunta: "Quem é o Naruto?",
    opcoes: ["Ninja", "Pirata", "Super-herói"],
    correta: 0
  },
  {
    pergunta: "Qual é o nome do martelo do Thor?",
    opcoes: ["Stormbreaker", "Mjolnir", "Excalibur"],
    correta: 1
  },
  {
    pergunta: "Quem é o vilão do Batman?",
    opcoes: ["Coringa", "Thanos", "Loki"],
    correta: 0
  }
];

let atual = 0;
let pontos = 0;

function mostrarPergunta() {
  document.getElementById("pergunta").innerText = quiz[atual].pergunta;
  document.getElementById("op0").innerText = quiz[atual].opcoes[0];
  document.getElementById("op1").innerText = quiz[atual].opcoes[1];
  document.getElementById("op2").innerText = quiz[atual].opcoes[2];
  document.getElementById("feedback").innerText = "";
}

function responder(opcao) {
  if (opcao === quiz[atual].correta) {
    pontos++;
    document.getElementById("feedback").innerText = "Acertou!";
  } else {
    document.getElementById("feedback").innerText = "Errou!";
  }

  atual++;

  if (atual < quiz.length) {
    setTimeout(mostrarPergunta, 1000);
  } else {
    setTimeout(() => {
      document.body.innerHTML = "<h1>Fim! Pontos: " + pontos + "/3</h1>";
    }, 1000);
  }
}

mostrarPergunta();