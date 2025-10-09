// Get the canvas element
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set the canvas dimensions
canvas.width = 800;
canvas.height = 600;

// Define the player and enemy objects
let player = {
    x: canvas.width / 2,
    y: canvas.height - 50,
    width: 50,
    height: 50,
    speed: 5
};

let enemies = [
    { x: 100, y: 100, width: 50, height: 50, speed: 2 },
    { x: 300, y: 200, width: 50, height: 50, speed: 3 },
    { x: 500, y: 300, width: 50, height: 50, speed: 4 }
];

// Define the game loop
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw the player
    ctx.fillStyle = 'blue';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw the enemies
    for (let i = 0; i < enemies.length; i++) {
        ctx.fillStyle = 'red';
        ctx.fillRect(enemies[i].x, enemies[i].y, enemies[i].width, enemies[i].height);

        // Move the enemies
        enemies[i].y += enemies[i].speed;

        // Check for collision with player
        if (checkCollision(player, enemies[i])) {
            alert('Game Over');
            location.reload();
        }

        // Reset enemy position
        if (enemies[i].y > canvas.height) {
            enemies[i].y = -50;
            enemies[i].x = Math.random() * (canvas.width - enemies[i].width);
        }
    }

    // Handle player movement
    if (rightPressed) {
        player.x += player.speed;
    }
    if (leftPressed) {
        player.x -= player.speed;
    }

    // Boundary checking for player
    if (player.x < 0) {
        player.x = 0;
    }
    if (player.x > canvas.width - player.width) {
        player.x = canvas.width - player.width;
    }

    requestAnimationFrame(gameLoop);
}

// Handle keyboard input
let rightPressed = false;
let leftPressed = false;

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        rightPressed = true;
    }
    if (e.key === 'ArrowLeft') {
        leftPressed = false;
        leftPressed = false;
        if (e.key === 'ArrowLeft') {
            leftPressed = true;
        }
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowRight') {
        rightPressed = false;
    }
    if (e.key === 'ArrowLeft') {
        leftPressed = false;
    }
});

// Check for collision between two objects
function checkCollision(obj1, obj2) {
    if (obj1.x + obj1.width > obj2.x &&
        obj1.x < obj2.x + obj2.width &&
        obj1.y + obj1.height > obj2.y &&
        obj1.y < obj2.y + obj2.height) {
        return true;
    }
    return false;
}

// Start the game loop
gameLoop();
