const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Confetti {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height - canvas.height;
    this.size = Math.random() * 8 + 4;
    this.speed = Math.random() * 3 + 2;
    this.angle = Math.random() * 2 * Math.PI;
    this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }

  update() {
    this.y += this.speed;
    this.x += Math.sin(this.angle);
    this.angle += 0.01;

    if(this.y > canvas.height) {
      this.y = -10;
      this.x = Math.random() * canvas.width;
    }
  }
}

const confettis = [];
for(let i = 0; i < 150; i++){
  confettis.push(new Confetti());
}

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  confettis.forEach(c => {
    c.update();
    c.draw();
  });
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
