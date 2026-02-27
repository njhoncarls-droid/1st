const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

class Particle {
  constructor(x, y, angle, speed) {
    this.x = x;
    this.y = y;
    this.dx = Math.cos(angle) * speed;
    this.dy = Math.sin(angle) * speed;
    this.life = 60;
  }

  update() {
    this.x += this.dx;
    this.y += this.dy;
    this.dy += 0.05; // gravity
    this.life--;
  }

  draw() {
    ctx.font = "20px Arial";
    ctx.fillText("❤️", this.x, this.y);
  }
}

class Firework {
  constructor(x, y) {
    this.x = x;
    this.y = canvas.height;
    this.targetY = y;
    this.exploded = false;
    this.particles = [];
  }

  explode() {
    let count = 60; // mas konti = less lag
    for (let i = 0; i < count; i++) {
      let angle = (Math.PI * 2 / count) * i;
      let speed = 3 + Math.random() * 2;
      this.particles.push(new Particle(this.x, this.y, angle, speed));
    }
    this.exploded = true;
  }

  update() {
    if (!this.exploded) {
      this.y -= 5;
      if (this.y <= this.targetY) {
        this.explode();
      }
    } else {
      this.particles.forEach(p => p.update());
    }
  }

  draw() {
    if (!this.exploded) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "yellow";
      ctx.fill();
    } else {
      this.particles.forEach(p => p.draw());
    }
  }
}

function launchFirework() {
  fireworks.push(
    new Firework(
      Math.random() * canvas.width,
      Math.random() * canvas.height / 2
    )
  );
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  fireworks.forEach((f, i) => {
    f.update();
    f.draw();
    if (f.exploded && f.particles.every(p => p.life <= 0)) {
      fireworks.splice(i, 1);
    }
  });
  requestAnimationFrame(animate);
}

setInterval(launchFirework, 1200);
animate();