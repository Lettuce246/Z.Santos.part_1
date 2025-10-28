//Giant Canvas
const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

canvas.width = 2200;
canvas.height = 1000;

//Particle

//Particle Velocity
let a = Math.random() * 2200;
let b = Math.random() * 1000;
let dx = 10;
let dy = 10;

//Particle Size
let radius = 20;


//Particle Drawing
const drawCircle = (x, y) => {

    context.beginPath();
    context.arc(x, y, radius, 0, 2 * Math.PI, false);

    //Particle Color
    context.strokeStyle = "#542f5c";
    context.stroke();
    context.fillStyle= "#b37abf";
    context.fill();

}

//Particle Animation
const animate = () => {

    //Clears Canvas
    context.clearRect(0, 0, 2200, 1000);
    requestAnimationFrame(animate);

    //Particle Edge Bounce
    if (a + radius > 2200 || a - radius < 0) {
        dx = -dx;
    } else if (b + radius > 1000 || b - radius < 0) {
        dy = -dy;
    }
    
    drawCircle(a, b);
    a = a + dx;
    b = b + dy;
}

const handleDrawing = (event) => {
    a = event.pageX;
    b = event.pageY;
    dx = Math.random() * 10;
    dy = Math.random() * 10;

}

animate();

canvas.addEventListener("click", handleDrawing);
























