document.addEventListener("DOMContentLoaded", () => {
    const reactionBox = document.getElementById("reaction-box");
    const padIcon = document.getElementById("pad-icon");
    const padMessage = document.getElementById("pad-message");
    const padSubtext = document.getElementById("pad-subtext");
    const timeDisplay = document.getElementById("time-display");
    const ratingDisplay = document.getElementById("rating-display");
    const startBtn = document.getElementById("start-btn");

    let currentState = "idle"; // States: idle, waiting, trigger, result
    let timeoutId = null;
    let startTime = 0;
    let reactionTime = 0;

    // Array of suspense texts to rotate game flavor during initialization
    const suspensePhrases = [
        "System Initializing...",
        "Calibrating Sensors...",
        "Analyzing Neural Synapse...",
        "Awaiting Core Sync Key..."
    ];

    startBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        initiateTestSequence();
    });

    reactionBox.addEventListener("click", () => {
        handlePadActivation();
    });

    function initiateTestSequence() {
        currentState = "waiting";
        startBtn.disabled = true;
        timeDisplay.textContent = "0 ms";
        ratingDisplay.textContent = "N/A";
        ratingDisplay.className = "stat-cyber-value rating-badge-glow";

        // Pull randomized intense game title for suspense
        const randomPhrase = suspensePhrases[Math.floor(Math.random() * suspensePhrases.length)];
        setPadVisualState("state-hold", "🛰️", randomPhrase, "Steady... Trigger node approaching.");

        // Random delay window latency timer between 2000ms and 4500ms
        const randomDelay = Math.floor(Math.random() * 2500) + 2000;

        timeoutId = setTimeout(() => {
            triggerGreenMatrix();
        }, randomDelay);
    }

    function triggerGreenMatrix() {
        currentState = "trigger";
        startTime = performance.now(); // High fidelity timer trigger node

        setPadVisualState("state-trigger", "⚡", "INTERCEPT NOW!", "STRIKE THE NEURAL ENGINE AXIS!");
    }

    function handlePadActivation() {
        if (currentState === "idle") return;

        // Anti-cheat early click verification barrier
        if (currentState === "waiting") {
            clearTimeout(timeoutId);
            currentState = "result";
            startBtn.disabled = false;
            setPadVisualState("state-hold", "💀", "Link Severed", "Trigger sequence bypassed. Early impulse detected.");
            timeDisplay.textContent = "Aborted";
            ratingDisplay.textContent = "Breached";
            ratingDisplay.classList.add("tier-poor");
            return;
        }

        if (currentState === "trigger") {
            const endTime = performance.now();
            reactionTime = Math.round(endTime - startTime);
            currentState = "result";
            startBtn.disabled = false;

            timeDisplay.textContent = `${reactionTime} ms`;
            
            // Map exact score structures and visual badges requested
            let calculatedScore = 0;
            let performanceTier = "";
            let tierClass = "";

            if (reactionTime < 200) {
                calculatedScore = 20;
                performanceTier = "Elite Reflexes";
                tierClass = "tier-elite";
            } else if (reactionTime <= 300) {
                calculatedScore = 15;
                performanceTier = "Fast Response";
                tierClass = "tier-fast";
            } else if (reactionTime <= 400) {
                calculatedScore = 10;
                performanceTier = "Average Sync";
                tierClass = "tier-average";
            } else if (reactionTime <= 500) {
                calculatedScore = 5;
                performanceTier = "Needs Practice";
                tierClass = "tier-poor";
            } else {
                calculatedScore = 0;
                performanceTier = "Legacy Speed";
                tierClass = "tier-poor";
            }

            ratingDisplay.textContent = performanceTier;
            ratingDisplay.classList.add(tierClass);
            
            setPadVisualState("state-success", "🏆", "Telemetry Locked", `Reflex core locked cleanly at ${reactionTime}ms.`);

            // Telemetry save out
            saveScore(calculatedScore);
        }
    }

    function setPadVisualState(stateClass, icon, msg, sub) {
        reactionBox.className = `reaction-trigger-pad ${stateClass}`;
        padIcon.textContent = icon;
        padMessage.textContent = msg;
        padSubtext.textContent = sub;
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
                game_name: 'Reaction Speed Test',
                score: score
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log("Telemetry System Sync Success:", data);
        })
        .catch(error => {
            console.error("Transmission Error:", error);
        });
    }
});
