const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let t = 0;

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let x = canvas.width / 2;
    let y = canvas.height / 2;

    let points = [];

    // Create snake curve points
    for (let i = 0; i < 120; i++) {
        let px = x + Math.sin(t + i * 0.2) * 150;
        let py = y + i * 4;
        points.push({ x: px, y: py });
    }

    // Draw bones along curve
    points.forEach((p, i) => {
        // Main spine point
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();

        // Side bones (ribs)
        let angle = Math.sin(i * 0.2 + t) * 0.5;

        let lx = p.x + Math.cos(angle) * 25;
        let ly = p.y + Math.sin(angle) * 25;

        let rx = p.x - Math.cos(angle) * 25;
        let ry = p.y - Math.sin(angle) * 25;

        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(p.x, p.y);
        ctx.lineTo(rx, ry);
        ctx.strokeStyle = "white";
        ctx.lineWidth = 1.5;
        ctx.stroke();
    });

    t += 0.03;
    requestAnimationFrame(draw);
}

draw();