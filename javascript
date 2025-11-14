const board = document.getElementById("gameBoard");
const movesText = document.getElementById("moves");
const bestText = document.getElementById("best");
const newGameBtn = document.getElementById("newGame");

let moves = 0;
let firstCard = null;
let lock = false;
let emojis = ["🍎","🍌","🍇","🍒","🍎","🍌","🍇","🍒"];

// Load best score from localStorage
let bestScore = localStorage.getItem("bestScore");
bestText.textContent = bestScore ? bestScore : "—";

function startGame() {
    moves = 0;
    movesText.textContent = moves;
    board.innerHTML = "";
    lock = false;
    firstCard = null;

    // Shuffle cards
    emojis.sort(() => Math.random() - 0.5);

    // Create cards
    emojis.forEach((emoji, index) => {
        const card = document.createElement("div");
        card.classList.add("card", "hidden");
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        card.textContent = emoji;

        card.addEventListener("click", () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lock || !card.classList.contains("hidden")) return;

    card.classList.remove("hidden");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    // Second card clicked
    moves++;
    movesText.textContent = moves;

    if (firstCard.dataset.emoji === card.dataset.emoji) {
        // Match
        firstCard = null;
    } else {
        // No match → hide again
        lock = true;
        setTimeout(() => {
            firstCard.classList.add("hidden");
            card.classList.add("hidden");
            firstCard = null;
            lock = false;
        }, 800);
    }

    // Check win
    if (document.querySelectorAll(".hidden").length === 0) {
        if (!bestScore || moves < bestScore) {
            localStorage.setItem("bestScore", moves);
            bestText.textContent = moves;
        }
        alert("You win! Moves: " + moves);
    }
}

newGameBtn.addEventListener("click", startGame);

startGame();
