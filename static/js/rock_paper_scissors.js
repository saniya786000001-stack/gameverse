// Sync DOM Selectors seamlessly with the redesigned premium Combat Core Arena layout
const choices = document.querySelectorAll('.choice');
const resultText = document.getElementById('result');
const playerChoiceText = document.getElementById('player-choice');
const computerChoiceText = document.getElementById('computer-choice');

const options = ['Rock', 'Paper', 'Scissors'];

choices.forEach(button => {
    button.addEventListener('click', () => {
        // Lockdown all tactical choice nodes during active sequence execution
        choices.forEach(btn => btn.disabled = true);

        const playerChoice = button.dataset.choice;
        const computerChoice = options[Math.floor(Math.random() * 3)];

        // Render Player Station choice node instantly with scale feedback
        playerChoiceText.textContent = `Your Choice: ${playerChoice}`;
        
        // Initiate Suspense Routine: AI Core calculations active
        computerChoiceText.textContent = '⚡ Checking Sequence...';
        computerChoiceText.classList.add('thinking-pulse');
        resultText.textContent = 'Processing...';
        
        // Reset old outcome shield configuration classes safely
        resultText.className = 'verdict-status-value';

        // 1-Second Core Mainframe Processing Latency Simulation
        setTimeout(() => {
            // Halt calculation blink animations
            computerChoiceText.classList.remove('thinking-pulse');
            computerChoiceText.textContent = `Computer Choice: ${computerChoice}`;

            // Release lockdown on input nodes for subsequent matches
            choices.forEach(btn => btn.disabled = false);

            // Execute original score-saving & criteria condition blocks
            if (playerChoice === computerChoice) {
                resultText.textContent = 'Draw!';
                resultText.classList.add('outcome-draw');
                saveScore(2);
            } else if (
                (playerChoice === 'Rock' && computerChoice === 'Scissors') ||
                (playerChoice === 'Paper' && computerChoice === 'Rock') ||
                (playerChoice === 'Scissors' && computerChoice === 'Paper')
            ) {
                resultText.textContent = 'You Win!';
                resultText.classList.add('outcome-win');
                saveScore(5);
            } else {
                resultText.textContent = 'Computer Wins!';
                resultText.classList.add('outcome-lose');
            }
        }, 1000);
    });
});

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
            game_name: 'Rock Paper Scissors',
            score: score
        })
    })
    .then(response => {
        console.log('Mainframe Sync Status:', response.status);
        return response.json();
    })
    .then(data => {
        console.log("Telemetry Response Block:", data);
    })
    .catch(error => {
        console.error('Data Transmission Sync Error:', error);
    });
}
