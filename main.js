window.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d"); // 2D drawing engine

    // Drawing a static square temporarily
    const squareSize = 50;
    const squareX = 100;
    const squareY = 80;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "red";
    ctx.fillRect(squareX, squareY, squareSize, squareSize)
});