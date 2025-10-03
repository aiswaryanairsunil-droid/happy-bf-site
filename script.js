window.onload = function() {
  // -----------------------------
  // Music & Next Button Handling
  // -----------------------------
  const audio = document.getElementById('audio');
  const musicBtn = document.getElementById('musicBtn');
  const nextBtn = document.getElementById('nextBtn');

  musicBtn.addEventListener('click', () => {
    audio.play();
    musicBtn.style.display = 'none';
  });

  nextBtn.addEventListener('click', () => {
    window.location.href = 'letter.html';
  });

  // -----------------------------
  // Falling Hearts Animation
  // -----------------------------
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  let hearts = [];
  const heartCount = 20; // reduced number of hearts

  // Create heart objects
  for (let i = 0; i < heartCount; i++) {
    hearts.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 20 + Math.random() * 20,
      vy: 1 + Math.random() * 2,
      swayDir: Math.random() > 0.5 ? 1 : -1
    });
  }

  // Draw smooth heart shape using bezier curves
  function drawHeart(x, y, size, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(x, y + topCurveHeight);
    ctx.bezierCurveTo(
      x, y, 
      x - size / 2, y, 
      x - size / 2, y + topCurveHeight
    );
    ctx.bezierCurveTo(
      x - size / 2, y + (size + topCurveHeight)/2, 
      x, y + (size + topCurveHeight)/1.1, 
      x, y + size
    );
    ctx.bezierCurveTo(
      x, y + (size + topCurveHeight)/1.1, 
      x + size / 2, y + (size + topCurveHeight)/2, 
      x + size / 2, y + topCurveHeight
    );
    ctx.bezierCurveTo(
      x + size / 2, y, 
      x, y, 
      x, y + topCurveHeight
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Animate hearts
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let heart of hearts) {
      heart.y += heart.vy;
      heart.x += 0.5 * heart.swayDir * Math.sin(heart.y / 20);

      if (heart.y > canvas.height + heart.size) {
        heart.y = -heart.size;
        heart.x = Math.random() * canvas.width;
      }

      drawHeart(heart.x, heart.y, heart.size, 'pink');
    }
    requestAnimationFrame(animate);
  }

  animate();
};

