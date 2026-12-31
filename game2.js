
const board = document.getElementById("gameBoard");

const scoreText = document.getElementById("score");
const levelText = document.getElementById("level");
const livesBox = document.getElementById("lives");

const startPanel = document.getElementById("startPanel");
const messagePanel = document.getElementById("messagePanel");

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");

const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");

const helpText = document.getElementById("helpText");

// Fruit images
const fruitImages = [
    "images/epal.png",
    "images/oren.png",
    "images/pisang.png",
    "images/tembikai.png"
];

// Game variables
let score = 0;
let lives = 3;
let level = 1;

let cards = [];
let selectedCards = [];
let matchedPairs = 0;

let lockBoard = false;
let gameEnded = false;
let previewTimer = null;

// Level settings
const levelPairs = [4, 6, 8];

// Shuffle cards
function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];

    }

    return array;
}

// Update lives
function updateLives() {

    const images = livesBox.querySelectorAll("img");

    images.forEach((img, index) => {

        img.classList.toggle("lost", index >= lives);

    });

}

// Start game
function startGame() {

    score = 0;
    lives = 3;
    level = 1;

    scoreText.textContent = score;
    levelText.textContent = level;

    updateLives();

    startPanel.hidden = true;
    messagePanel.hidden = true;

    startLevel();

}

// Start each level
function startLevel() {

    clearTimeout(previewTimer);

    board.innerHTML = "";

    selectedCards = [];
    matchedPairs = 0;

    lockBoard = true;
    gameEnded = false;

    const numberOfPairs = levelPairs[level - 1];

    const selectedFruits = fruitImages.slice(0, numberOfPairs);

    cards = [];

    selectedFruits.forEach((fruit, index) => {

        cards.push({
            id: index,
            image: fruit
        });

        cards.push({
            id: index,
            image: fruit
        });

    });

    shuffle(cards);

    // Create cards
    cards.forEach((card, index) => {

        const button = document.createElement("button");

        button.className = "card";
        button.type = "button";

        button.innerHTML = `
            <img src="${card.image}" alt="Fruit">
        `;

        button.dataset.id = card.id;

        button.addEventListener("click", function() {

            selectCard(button, card);

        });

        board.appendChild(button);

    });

    helpText.textContent = "Memorise the pictures!";

    // Show pictures for 3 seconds
    previewTimer = setTimeout(function() {

        if (gameEnded) return;

        hideCards();

    }, 3000);

}

// Hide all cards
function hideCards() {

    const allCards = board.querySelectorAll(".card");

    allCards.forEach(card => {

        card.innerHTML = `<span class="question">?</span>`;

    });

    lockBoard = false;

    helpText.textContent = "Find the matching pictures!";

}

// Select card
function selectCard(button, card) {

    if (
        lockBoard ||
        gameEnded ||
        button.classList.contains("matched") ||
        selectedCards.includes(button)
    ) {

        return;

    }

    button.innerHTML = `
        <img src="${card.image}" alt="Fruit">
    `;

    selectedCards.push(button);

    // Check two selected cards
    if (selectedCards.length === 2) {

        lockBoard = true;

        const firstCard = selectedCards[0];
        const secondCard = selectedCards[1];

        if (firstCard.dataset.id === secondCard.dataset.id) {

            // Correct match
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");

            score += 10;
            matchedPairs++;

            scoreText.textContent = score;

            selectedCards = [];
            lockBoard = false;

            // Check level completed
            if (matchedPairs === levelPairs[level - 1]) {

                setTimeout(levelCompleted, 500);

            }

        } else {

            // Wrong match
            setTimeout(function() {

                firstCard.innerHTML = `<span class="question">?</span>`;
                secondCard.innerHTML = `<span class="question">?</span>`;

                selectedCards = [];

                loseLife();

                if (!gameEnded) {
                    lockBoard = false;
                }

            }, 800);

        }

    }

}

// Lose life
function loseLife() {

    lives--;

    updateLives();

    if (lives <= 0) {

        gameOver();

    }

}

// Level completed
function levelCompleted() {

    if (gameEnded) return;

    lockBoard = true;

    if (level === 3) {

        gameEnded = true;

        messageTitle.textContent = "Congratulations!";

        messageText.textContent =
            "You completed all levels! Final score: " + score;

        nextButton.textContent = "Play Again";

    } else {

        level++;

        messageTitle.textContent = "Level Completed!";

        messageText.textContent =
            "Great job! Get ready for Level " + level;

        nextButton.textContent = "Next Level";

    }

    messagePanel.hidden = false;

}

// Game over
function gameOver() {

    gameEnded = true;

    clearTimeout(previewTimer);

    messageTitle.textContent = "Game Over!";

    messageText.textContent =
        "You ran out of lives! Your score: " + score;

    nextButton.textContent = "Try Again";

    messagePanel.hidden = false;

}

// Button events
startButton.addEventListener("click", startGame);

nextButton.addEventListener("click", function() {

    messagePanel.hidden = true;

    if (level > 3 || lives <= 0) {

        startGame();

    } else {

        startLevel();

    }

});

// Initial display
