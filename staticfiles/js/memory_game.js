// Sync elements seamlessly with the updated gaming platform template layout
const board = document.getElementById('memory-board');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');
const timerDisplay = document.getElementById('timer-display');

let cards = [
    '🍎', '🍎',
    '🍌', '🍌',
    '🍇', '🍇',
    '🍉', '🍉',
    '🍒', '🍒',
    '🍓', '🍓'
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

let timeLeft = 60;
let timerInterval = null;
let gameActive = false;

startGame();

restartBtn.addEventListener('click', startGame);

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        if (timerDisplay) {
            timerDisplay.textContent = `Time Left: ${timeLeft}s`;
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            gameActive = false;
            lockBoard = true;
            statusText.textContent = "Time Up!";
        }
    }, 1000);
}

function startGame() {
    clearInterval(timerInterval);
    timeLeft = 60;
    gameActive = true;
    
    if (timerDisplay) {
        timerDisplay.textContent = `Time Left: ${timeLeft}s`;
    }

    board.innerHTML = '';

    matchedPairs = 0;

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    statusText.textContent = 'Match all pairs!';

    cards.sort(() => Math.random() - 0.5);

    cards.forEach(emoji => {
        const card = document.createElement('button');
        card.classList.add('card');
        card.dataset.emoji = emoji;
        card.textContent = '?';
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });

    startTimer();
}

function flipCard() {
    if (
        !gameActive ||
        lockBoard ||
        this === firstCard ||
        this.textContent !== '?'
    ) {
        return;
    }

    this.textContent = this.dataset.emoji;

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    checkMatch();
}

function checkMatch() {
    if (
        firstCard.dataset.emoji ===
        secondCard.dataset.emoji
    ) {
        matchedPairs++;
        firstCard = null;
        secondCard = null;

        if (matchedPairs === 6) {
            clearInterval(timerInterval);
            gameActive = false;

            statusText.textContent = 'You Won!';

            let timeTaken = 60 - timeLeft;
            let score = 0;

            if (timeTaken >= 0 && timeTaken <= 20) {
                score = 20;
            } else if (timeTaken >= 21 && timeTaken <= 40) {
                score = 15;
            } else if (timeTaken >= 41 && timeTaken <= 60) {
                score = 10;
            }

            saveScore(score);
        }
    } else {
        lockBoard = true;

        setTimeout(() => {
            firstCard.textContent = '?';
            secondCard.textContent = '?';
            firstCard = null;
            secondCard = null;
            lockBoard = false;
        }, 1000);
    }
}

function getCSRFToken() {
    return document.querySelector('[name=csrfmiddlewaretoken]').value;
}

function saveScore(score) {
    fetch('/save-score/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCSRFToken()
        },
        body: JSON.stringify({
            game_name: 'Memory Game',
            score: score
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
    });
}
