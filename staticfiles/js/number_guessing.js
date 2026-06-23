// static/js/number_guessing.js
document.addEventListener("DOMContentLoaded", () => {
    const guessInput = document.getElementById("guess-input");
    const guessBtn = document.getElementById("guess-btn");
    const feedbackMessage = document.getElementById("feedback-message");
    const attemptsDisplay = document.getElementById("attempts-display");
    const restartBtn = document.getElementById("restart-btn");

    let targetNumber = 0;
    let attempts = 0;
    let gameActive = true;

    function initGame() {
        targetNumber = Math.floor(Math.random() * 100) + 1;
        attempts = 0;
        gameActive = true;
        
        attemptsDisplay.textContent = "Attempts: 0";
        feedbackMessage.textContent = "Guess a number between 1 and 100!";
        guessInput.value = "";
        guessInput.disabled = false;
        guessBtn.disabled = false;
        restartBtn.style.display = "none";
    }

    function checkGuess() {
        if (!gameActive) return;

        const userGuess = parseInt(guessInput.value);

        if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
            feedbackMessage.textContent = "Please enter a valid number between 1 and 100.";
            return;
        }

        attempts++;
        attemptsDisplay.textContent = `Attempts: ${attempts}`;

        if (userGuess === targetNumber) {
            // Disable immediately to prevent multi-click score duplicate submission exploits
            gameActive = false;
            guessInput.disabled = true;
            guessBtn.disabled = true;
            
            feedbackMessage.textContent = "Correct!";
            restartBtn.style.display = "inline-block";
            
            let score = 0;
            if (attempts >= 1 && attempts <= 7) {
                score = 20;
            } else if (attempts >= 8 && attempts <= 12) {
                score = 15;
            } else if (attempts >= 13 && attempts <= 18) {
                score = 10;
            } else {
                score = 5;
            }

            saveScore(score);
        } else if (userGuess > targetNumber) {
            feedbackMessage.textContent = "Too High";
            guessInput.value = "";
        } else {
            feedbackMessage.textContent = "Too Low";
            guessInput.value = "";
        }
    }

    guessBtn.addEventListener("click", checkGuess);
    
    guessInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            checkGuess();
        }
    });

    restartBtn.addEventListener("click", initGame);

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
                game_name: 'Number Guessing Game',
                score: score
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
        });
    }

    initGame();
});
