
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const livesBox = document.getElementById("lives");

const startPanel = document.getElementById("startPanel");
const gameOverPanel = document.getElementById("gameOverPanel");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
const finalScore = document.getElementById("finalScore");

// Load all images
function loadImage(name) {
    const img = new Image();
    img.src = "images/" + name + ".png";
    return img;
}

const backgroundImage = loadImage("latar");
const basketImage = loadImage("bakul");
const bombImage = loadImage("bom");
const lifeImage = loadImage("nyawa");

const fruits = [
    loadImage("epal"),
    loadImage("oren"),
    loadImage("pisang"),
    loadImage("tembikai")
];

// Game variables
let score = 0;
let lives = 3;
let objects = [];
let gameRunning = false;

let lastTime = 0;
let spawnTimer = 0;

const basket = {
    x: 350,
    y: 375,
    width: 100,
    height: 65,
    speed: 7
};

let keys = {
    left: false,
    right: false
};

// Draw background
function drawBackground() {
    if (backgroundImage.complete && backgroundImage.naturalWidth > 0) {
        ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);
    } else {
        ctx.fillStyle = "#8fcf83";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
}

// Draw image
function drawObject(image, x, y, width, height) {
    if (image.complete && image.naturalWidth > 0) {
        ctx.drawImage(image, x, y, width, height);
    }
}

// Start game
function startGame() {
    score = 0;
    lives = 3;
    objects = [];

    basket.x = 350;

    gameRunning = true;
    lastTime = 0;
    spawnTimer = 0;

    scoreText.textContent = score;
    updateLives();

    startPanel.hidden = true;
    gameOverPanel.hidden = true;

    requestAnimationFrame(gameLoop);
}

// Create fruit or bomb
function createObject() {
    const isBomb = Math.random() < 0.20;

    const fruit = fruits[
        Math.floor(Math.random() * fruits.length)
    ];

    objects.push({
        x: Math.random() * 740 + 10,
        y: -50,
        width: 45,
        height: 45,
        speed: 2 + Math.random() * 2,
        type: isBomb ? "bomb" : "fruit",
        image: isBomb ? bombImage : fruit
    });
}

// Update lives
function updateLives() {
    const lifeImages = livesBox.querySelectorAll("img");

    lifeImages.forEach((image, index) => {
        image.classList.toggle("lost", index >= lives);
    });
}

// Lose life
function loseLife() {
    lives--;
    updateLives();

    if (lives <= 0) {
        endGame();
    }
}

// Game over
function endGame() {
    gameRunning = false;
    finalScore.textContent = score;
    gameOverPanel.hidden = false;
}

// Draw game
function drawGame() {
    drawBackground();

    // Draw basket
    drawObject(
        basketImage,
        basket.x,
        basket.y,
        basket.width,
        basket.height
    );

    // Draw fruits and bombs
    objects.forEach(object => {
        drawObject(
            object.image,
            object.x,
            object.y,
            object.width,
            object.height
        );
    });
}

// Check collision
function checkCollision(object) {
    return (
        object.x < basket.x + basket.width &&
        object.x + object.width > basket.x &&
        object.y < basket.y + basket.height &&
        object.y + object.height > basket.y
    );
}

// Update game
function updateGame(deltaTime) {

    // Move basket
    if (keys.left) {
        basket.x -= basket.speed;
    }

    if (keys.right) {
        basket.x += basket.speed;
    }

    basket.x = Math.max(
        0,
        Math.min(canvas.width - basket.width, basket.x)
    );

    // Create objects
    spawnTimer += deltaTime;

    if (spawnTimer > 900) {
        createObject();
        spawnTimer = 0;
    }

    // Move objects
    objects.forEach(object => {
        object.y += object.speed;

        if (checkCollision(object)) {

            if (object.type === "fruit") {
                score += 10;
                scoreText.textContent = score;
            } else {
                loseLife();
            }

            object.caught = true;
        }

        // Fruit missed
        if (object.y > canvas.height && !object.caught) {
            if (object.type === "fruit") {
                loseLife();
            }

            object.caught = true;
        }
    });

    objects = objects.filter(object => !object.caught);
}

// Main game loop
function gameLoop(timestamp) {
    if (!gameRunning) return;

    if (!lastTime) {
        lastTime = timestamp;
    }

    const deltaTime = timestamp - lastTime;
    lastTime = timestamp;

    updateGame(deltaTime);
    drawGame();

    if (gameRunning) {
        requestAnimationFrame(gameLoop);
    }
}

// Keyboard control
document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        keys.left = true;
        event.preventDefault();
    }

    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        keys.right = true;
        event.preventDefault();
    }
});

document.addEventListener("keyup", function(event) {
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        keys.left = false;
    }

    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        keys.right = false;
    }
});

// Mouse control
canvas.addEventListener("mousemove", function(event) {
    if (!gameRunning) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = (event.clientX - rect.left) * canvas.width / rect.width;

    basket.x = mouseX - basket.width / 2;
});

// Touch control
canvas.addEventListener("touchmove", function(event) {
    if (!gameRunning) return;

    event.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const touchX = (event.touches[0].clientX - rect.left)
        * canvas.width / rect.width;

    basket.x = touchX - basket.width / 2;
}, { passive: false });

// Buttons
startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", startGame);

// Initial screen
drawGame();
