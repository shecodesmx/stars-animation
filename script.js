const canvas = document.getElementById("Stars");
const ctx = canvas.getContext("2d");

let delta = 0.5;
let isPaused = false;
let trailsEnabled = false;
let speedMultiplier = 1;
let stars = [];

const InitCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    if (!trailsEnabled) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    } else {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
};

class Star {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.glow = color + "88";
        this.radius = 0.2;
        this.twinkle = Math.random() * Math.PI * 2;
    }

    beforeStart() {
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.radius = 0.2;
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.color = getRandomColor();
            this.glow = this.color + "88";
        }
    }

    move() {
        this.radius += (0.1 / delta) * speedMultiplier;
        const speed = 100 * delta;
        this.x += (this.x - canvas.width / 2) * (this.radius / speed) * speedMultiplier;
        this.y += (this.y - canvas.height / 2) * (this.radius / speed) * speedMultiplier;
        this.twinkle += 0.1;
    }

    draw() {
        this.beforeStart();
        if (!isPaused) {
            this.move();
        }

        const twinkleEffect = Math.sin(this.twinkle) * 0.5 + 0.5;
        const glowRadius = this.radius * (1.2 + twinkleEffect * 0.5);

        ctx.beginPath();
        ctx.fillStyle = this.glow;
        ctx.arc(this.x, this.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.x, this.y, this.radius * (0.8 + twinkleEffect * 0.2), 0, Math.PI * 2);
        ctx.fill();
    }
}

function getRandomColor() {
    const colors = [
        "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8",
        "#F7DC6F", "#BB8FCE", "#85C1E2", "#F8B195", "#C06C84",
        "#6C5B7B", "#355C7D", "#F67280", "#C8E6C9", "#FFD93D",
        "#6BCF7F", "#FF8B94", "#A8E6CF", "#FFD3B6", "#FFAAA5",
        "#FF85A2", "#7FDBFF", "#39CCCC", "#FF4136", "#2ECC40"
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function createStarArray(amount = 100) {
    const x = () => Math.random() * window.innerWidth;
    const y = () => Math.random() * window.innerHeight;
    return Array.from({ length: amount }, () => new Star(x(), y(), getRandomColor()));
}

stars = createStarArray(150);

function animate() {
    InitCanvas();
    stars.forEach(star => star.draw());
    requestAnimationFrame(animate);
}

function updateStarCount() {
    document.getElementById('starCount').textContent = stars.length;
}

function updateSpeedDisplay() {
    document.getElementById('speedDisplay').textContent = speedMultiplier + 'x';
}

document.getElementById('togglePause').addEventListener('click', function () {
    isPaused = !isPaused;
    this.textContent = isPaused ? '▶️ Reanudar' : '⏸ Pausar';
});

document.getElementById('addStars').addEventListener('click', function () {
    const newStars = createStarArray(50);
    stars = stars.concat(newStars);
    updateStarCount();
});

document.getElementById('removeStars').addEventListener('click', function () {
    if (stars.length > 50) {
        stars = stars.slice(0, -50);
        updateStarCount();
    }
});


document.getElementById('changeSpeed').addEventListener('click', function () {
    speedMultiplier = speedMultiplier >= 3 ? 0.5 : speedMultiplier + 0.5;
    updateSpeedDisplay();
});

canvas.addEventListener('click', function (e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    for (let i = 0; i < 10; i++) {
        const offsetX = (Math.random() - 0.5) * 50;
        const offsetY = (Math.random() - 0.5) * 50;
        stars.push(new Star(x + offsetX, y + offsetY, getRandomColor()));
    }
    updateStarCount();
});

window.addEventListener('load', () => {
    InitCanvas();
    animate();
    updateStarCount();
    updateSpeedDisplay();
});

window.addEventListener('resize', () => {
    InitCanvas();
});

window.addEventListener("scroll", () => {
    delta = window.scrollY * 0.01 + 0.5;
    delta = Math.max(0.5, Math.min(delta, 5));
});