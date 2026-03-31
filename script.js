let pontosX = 0;
let pontosO = 0;
let jogadas = 0;

let jogadorAtual = 'X';
const casas = document.querySelectorAll('.casa');

const combinacoesVitoria = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

// clique nas casas
casas.forEach(casa => {
    casa.addEventListener('click', () => {
        if (!casa.innerText) {
            casa.innerText = jogadorAtual;

            jogadas++;

            verificarVitoria();

            jogadorAtual = jogadorAtual === 'X' ? 'O' : 'X';
        }
    });
});

// verificar vitória
function verificarVitoria() {
    for (const combinacao of combinacoesVitoria) {
        const [a, b, c] = combinacao;

        if (
            casas[a].innerText === casas[b].innerText &&
            casas[a].innerText === casas[c].innerText &&
            casas[a].innerText !== ""
        ) {
            let vencedor = casas[a].innerText;

            // 🔥 destacar linha vencedora
            casas[a].classList.add('vencedor');
            casas[b].classList.add('vencedor');
            casas[c].classList.add('vencedor');

            // 🔥 atualizar placar
            if (vencedor === "X") {
                pontosX++;
            } else {
                pontosO++;
            }

            document.getElementById("pontosX").innerText = "X: " + pontosX;
            document.getElementById("pontosO").innerText = "O: " + pontosO;

            // ⏱️ esperar pra mostrar destaque
            setTimeout(() => {
                alert("Jogador " + vencedor + " venceu!");
                resetarJogo();
            }, 500);

            return;
        }
    }

    // empate
    if (jogadas === 9) {
        setTimeout(() => {
            alert("Deu empate!");
            resetarJogo();
        }, 300);
    }
}

// resetar jogo
function resetarJogo() {
    casas.forEach(casa => {
        casa.innerText = "";
        casa.classList.remove('vencedor'); // remove destaque
    });

    jogadorAtual = "X";
    jogadas = 0;
}