<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Canvas 下雪效果</title>
  <style>
    body {
      margin: 0;
      overflow: hidden;
      background: linear-gradient(180deg, #0b132b, #1c2541);
    }
    canvas {
      display: block;
      background: transparent;
    }
  </style>
</head>
<body>

<canvas id="snowCanvas"></canvas>

<script>
  const canvas = document.getElementById('snowCanvas');
  const ctx = canvas.getContext('2d');

  let width, height;
  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // 雪花类
  class Snowflake {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * -height;
      this.radius = Math.random() * 2 + 1; // 雪花大小
      this.speed = Math.random() * 1.5 + 0.5; // 下落速度
      this.sway = Math.random() * 0.5 + 0.2; // 摇摆幅度
      this.offset = Math.random() * Math.PI * 2; // 初始相位
    }

    update() {
      this.y += this.speed;
      this.x += Math.sin(this.offset + Date.now() * 0.001) * this.sway;

      if (this.y > height) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, 0.9)`;
      ctx.fill();
    }

    reset() {
      this.y = Math.random() * -50;
      this.x = Math.random() * width;
      this.radius = Math.random() * 2 + 1;
      this.speed = Math.random() * 1.5 + 0.5;
      this.sway = Math.random() * 0.5 + 0.2;
      this.offset = Math.random() * Math.PI * 2;
    }
  }

  const snowflakes = [];
  const snowCount = 300; // 雪花数量

  function init() {
    for (let i = 0; i < snowCount; i++) {
      snowflakes.push(new Snowflake());
    }
    animate();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let snow of snowflakes) {
      snow.update();
      snow.draw();
    }
    requestAnimationFrame(animate);
  }

  init();
</script>

</body>
</html>