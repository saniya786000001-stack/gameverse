document.addEventListener("DOMContentLoaded", () => {

    const modeSection = document.getElementById("mode-section");
    const symbolSection = document.getElementById("symbol-section");

    const btnFriend = document.getElementById("friend-mode");
    const btnComputer = document.getElementById("computer-mode");

    const btnChooseX = document.getElementById("choose-x");
    const btnChooseO = document.getElementById("choose-o");

    const board = document.getElementById("board");
    const statusText = document.getElementById("status");
    const resetBtn = document.getElementById("reset-btn");

    const cells = document.querySelectorAll(".cell");

    let gameMode = "";
    let userSymbol = "";
    let currentPlayer = "X";

    let gameActive = false;
    let computerThinking = false;

    let boardState = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]
    ];

    function showStep(step) {

        if (step === 1) {

            modeSection.style.display = "block";
            symbolSection.style.display = "none";
            board.style.display = "none";
            resetBtn.style.display = "none";

            statusText.textContent = "";

        } else if (step === 2) {

            modeSection.style.display = "none";
            symbolSection.style.display = "block";
            board.style.display = "none";
            resetBtn.style.display = "none";

            statusText.textContent = "";

        } else {

            modeSection.style.display = "none";
            symbolSection.style.display = "none";
            board.style.display = "grid";
            resetBtn.style.display = "inline-block";
        }
    }

    btnFriend.addEventListener("click", () => {

        gameMode = "friend";
        showStep(2);

    });

    btnComputer.addEventListener("click", () => {

        gameMode = "computer";
        showStep(2);

    });

    btnChooseX.addEventListener("click", () => {

        userSymbol = "X";
        startGame();

    });

    btnChooseO.addEventListener("click", () => {

        userSymbol = "O";
        startGame();

    });

    function startGame() {

        boardState = [
            "", "", "",
            "", "", "",
            "", "", ""
        ];

        currentPlayer = "X";
        gameActive = true;
        computerThinking = false;

        cells.forEach(cell => {
            cell.textContent = "";
        });

        showStep(3);

        updateStatus();

        if (
            gameMode === "computer" &&
            userSymbol === "O"
        ) {
            computerThinking = true;

            setTimeout(() => {
                computerMove();
            }, 500);
        }
    }

    function updateStatus() {

        if (!gameActive) return;

        statusText.textContent =
            `Turn: ${currentPlayer}`;
    }

    cells.forEach(cell => {

        cell.addEventListener("click", () => {

            const index =
                parseInt(cell.dataset.index);

            if (!gameActive) return;

            if (computerThinking) return;

            if (boardState[index] !== "") return;

            if (
                gameMode === "computer" &&
                currentPlayer !== userSymbol
            ) {
                return;
            }

            makeMove(index);
        });

    });

    function makeMove(index) {

        boardState[index] = currentPlayer;
        cells[index].textContent = currentPlayer;

        if (checkWinner(currentPlayer)) {

            endGame(currentPlayer);
            return;
        }

        if (checkDraw()) {

            gameActive = false;

            statusText.textContent = "Draw!";

            saveScore(5);

            return;
        }

        currentPlayer =
            currentPlayer === "X"
                ? "O"
                : "X";

        updateStatus();

        if (
            gameMode === "computer" &&
            currentPlayer !== userSymbol &&
            gameActive
        ) {

            computerThinking = true;

            setTimeout(() => {
                computerMove();
            }, 500);
        }
    }

    function computerMove() {

        if (!gameActive) {
            computerThinking = false;
            return;
        }

        const emptyCells = [];

        boardState.forEach((cell, index) => {

            if (cell === "") {
                emptyCells.push(index);
            }

        });

        if (emptyCells.length === 0) {

            computerThinking = false;
            return;
        }

        const randomMove =
            emptyCells[
                Math.floor(
                    Math.random() *
                    emptyCells.length
                )
            ];

        computerThinking = false;

        makeMove(randomMove);
    }

    function checkWinner(symbol) {

        return winningConditions.some(condition => {

            return condition.every(index => {

                return boardState[index] === symbol;

            });

        });
    }

    function checkDraw() {

        return boardState.every(cell => cell !== "");
    }

    function endGame(winner) {

        gameActive = false;
        computerThinking = false;

        if (winner === userSymbol) {

            statusText.textContent =
                "You Win!";

            saveScore(10);

        } else {

            statusText.textContent =
                "You Lose!";
        }
    }

    resetBtn.addEventListener("click", () => {

        startGame();

    });

    function getCSRFToken() {

        return document.querySelector(
            '[name=csrfmiddlewaretoken]'
        ).value;
    }

    function saveScore(score) {

        fetch('/save-score/', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCSRFToken()
            },

            body: JSON.stringify({

                game_name: 'Tic Tac Toe',
                score: score

            })

        })
        .then(response => response.json())
        .then(data => {

            console.log(data);

        })
        .catch(error => {

            console.error(error);

        });
    }

    showStep(1);

});