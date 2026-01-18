const allPhotos = [
    '1.png', '2.png', '3.png', '4.png', '5.png', 
    '6.png', '7.png', '8.png', '9.png', '10.png',
    '11.png', '12.png', '13.png', '14.png', '15.png'
];

let deck = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let playerName = "";
let difficultyNum = 0;
let clickEscudoCount = 0;

document.addEventListener('DOMContentLoaded', showRanking);

function setDifficulty(num) {
    const input = document.getElementById('player-name').value;
    if (input.trim() === "") {
        alert("¡Escribe tu nombre!");
        return;
    }
    
    playerName = input;
    difficultyNum = num; 
    
    const selectedPhotos = allPhotos.slice(0, num);
    deck = [...selectedPhotos, ...selectedPhotos];
    deck.sort(() => Math.random() - 0.5);
    
    startLevel();
}

function startLevel() {
    document.getElementById('display-name').innerText = playerName;
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    
    const board = document.getElementById('game-board');
    board.innerHTML = '';

    // Ajuste visual para móvil: si son 30 cartas, usamos 5 columnas
    if(difficultyNum === 15) {
        board.classList.add('diff-15');
    } else {
        board.classList.remove('diff-15');
    }

    deck.forEach(imgFile => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = imgFile;
        card.innerHTML = `
            <div class="card-back">?</div>
            <div class="card-front"><img src="${imgFile}" loading="lazy"></div>
        `;
        // Usamos click (funciona perfecto en táctil)
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
        this.classList.add('flipped');
        flippedCards.push(this);

        if (flippedCards.length === 2) {
            moves++;
            document.getElementById('move-count').innerText = moves;
            checkMatch();
        }
    }
}

function checkMatch() {
    const [c1, c2] = flippedCards;
    if (c1.dataset.id === c2.dataset.id) {
        matchedPairs++;
        flippedCards = [];
        if (matchedPairs === difficultyNum) {
            setTimeout(() => {
                alert(`¡Victoria ${playerName}! Movimientos: ${moves}`);
                saveScore(playerName, moves);
            }, 500);
        }
    } else {
        setTimeout(() => {
            c1.classList.remove('flipped');
            c2.classList.remove('flipped');
            flippedCards = [];
        }, 800); // Un poco más rápido para móvil
    }
}

function saveScore(name, score) {
    let ranking = JSON.parse(localStorage.getItem('ranking_memoria_sar')) || [];
    ranking.push({ name: name, moves: score });
    ranking.sort((a, b) => a.moves - b.moves);
    ranking = ranking.slice(0, 5);
    localStorage.setItem('ranking_memoria_sar', JSON.stringify(ranking));
    showRanking();
}

function showRanking() {
    const tableBody = document.getElementById('ranking-body');
    const ranking = JSON.parse(localStorage.getItem('ranking_memoria_sar')) || [];
    tableBody.innerHTML = ranking.map(p => `
        <tr><td>${p.name}</td><td><strong>${p.moves}</strong> pts</td></tr>
    `).join('');
}

document.getElementById('escudo-sar').addEventListener('click', () => {
    clickEscudoCount++;
    if (clickEscudoCount === 3) {
        if(confirm("¿Borrar ranking?")) {
            localStorage.removeItem('ranking_memoria_sar');
            showRanking();
        }
        clickEscudoCount = 0;
    }
    setTimeout(() => { clickEscudoCount = 0; }, 2000);
});