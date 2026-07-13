const screens = [...document.querySelectorAll(".screen")];
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const typedLetter = document.getElementById("typedLetter");
const counterBtn = document.getElementById("counterBtn");

const letterText = `Untuk Buna, istriku tercinta...

Sejak 1 November 2022, hidup Ayah perlahan berubah. Bukan karena dunia menjadi lebih mudah, tetapi karena sejak saat itu Ayah punya seseorang yang membuat setiap langkah terasa lebih berarti.

Lalu pada 21 Juni 2024, Buna bukan lagi hanya seseorang yang Ayah cintai. Buna menjadi istri Ayah, teman hidup Ayah, tempat Ayah pulang, dan rumah yang selalu Ayah rindukan.

Terima kasih karena sudah menerima Ayah dengan segala kekurangan. Terima kasih karena tetap berada di samping Ayah di hari-hari yang indah, juga di hari-hari ketika Ayah mungkin tidak mudah untuk dipahami.

Ayah mungkin tidak selalu pandai mengungkapkan perasaan. Kadang cinta Ayah hadir dalam bentuk yang sederhana, dalam diam, dalam perhatian kecil, atau dalam doa yang Buna tidak pernah dengar. Tetapi percayalah, di setiap rencana Ayah selalu ada nama Buna. Di setiap lelah Ayah, ada harapan untuk membuat Buna bahagia.

Ayah tidak berjanji bahwa hidup kita akan selalu sempurna. Namun Ayah berjanji akan terus belajar menjadi suami yang lebih baik, menjadi tempat Buna bersandar, dan menjadi seseorang yang tetap menggenggam tangan Buna ketika dunia sedang tidak ramah.

Bila nanti rambut kita memutih, langkah kita melambat, dan wajah kita tak lagi seperti hari ini, Ayah tetap ingin duduk di samping Buna dan berkata:

“Terima kasih sudah menjadi cinta terbaik dalam hidup Ayah.”

Ayah mencintai Buna, bukan hanya untuk hari ini, tetapi untuk setiap hari yang akan kita lewati bersama.

Dengan seluruh cinta yang Ayah punya,
Ayah ❤️`;

function showScreen(id) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === id);
  });
}

async function tryPlayMusic() {
  try {
    await bgMusic.play();
    musicToggle.textContent = "🔊";
  } catch {
    musicToggle.textContent = "🔇";
  }
}

document.getElementById("startBtn").addEventListener("click", async () => {
  await tryPlayMusic();
  showScreen("quiz");
});

musicToggle.addEventListener("click", async () => {
  if (bgMusic.paused) {
    await tryPlayMusic();
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🔇";
  }
});

const wrongAnswers = document.querySelectorAll(".answer.wrong");
const quizMessage = document.getElementById("quizMessage");

wrongAnswers.forEach((button) => {
  const moveButton = () => {
    const maxX = Math.max(0, window.innerWidth - button.offsetWidth - 30);
    const maxY = Math.max(0, window.innerHeight - button.offsetHeight - 30);

    button.style.position = "fixed";
    button.style.left = `${Math.random() * maxX}px`;
    button.style.top = `${Math.random() * maxY}px`;
    button.style.zIndex = "20";
    quizMessage.textContent = "Hehe... jawaban itu tidak bisa dipilih 😜";
  };

  button.addEventListener("mouseenter", moveButton);
  button.addEventListener("touchstart", (event) => {
    event.preventDefault();
    moveButton();
  }, { passive: false });
  button.addEventListener("click", moveButton);
});

document.querySelector(".answer.correct").addEventListener("click", () => {
  quizMessage.textContent = "Benar! Buna adalah perempuan paling Ayah sayang ❤️";
  setTimeout(() => showScreen("memory"), 1200);
});

document.getElementById("letterBtn").addEventListener("click", () => {
  showScreen("letter");
  typeLetter();
});

let typingStarted = false;
function typeLetter() {
  if (typingStarted) return;
  typingStarted = true;

  let index = 0;
  const timer = setInterval(() => {
    typedLetter.textContent += letterText[index] || "";
    index += 1;
    typedLetter.scrollTop = typedLetter.scrollHeight;

    if (index >= letterText.length) {
      clearInterval(timer);
      counterBtn.classList.remove("hidden");
    }
  }, 24);
}

counterBtn.addEventListener("click", () => {
  showScreen("counter");
  updateCounter();
});

const relationshipStart = new Date("2022-11-01T00:00:00+07:00");

function updateCounter() {
  const now = new Date();
  let diff = Math.max(0, now - relationshipStart);

  const days = Math.floor(diff / 86400000);
  diff %= 86400000;
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  diff %= 60000;
  const seconds = Math.floor(diff / 1000);

  document.getElementById("daysTogether").textContent = days.toLocaleString("id-ID");
  document.getElementById("hoursTogether").textContent = hours;
  document.getElementById("minutesTogether").textContent = minutes;
  document.getElementById("secondsTogether").textContent = seconds;
}

setInterval(updateCounter, 1000);

document.getElementById("finalBtn").addEventListener("click", () => {
  showScreen("finale");
  startFireworks();
  burstHearts(45);
});

document.getElementById("replayBtn").addEventListener("click", () => {
  location.reload();
});

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = ["❤️", "💗", "💕", "💖", "🌸"][Math.floor(Math.random() * 5)];
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${14 + Math.random() * 24}px`;
  heart.style.opacity = `${0.35 + Math.random() * 0.55}`;
  heart.style.animationDuration = `${5 + Math.random() * 6}s`;
  document.getElementById("hearts-container").appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}

setInterval(createHeart, 600);

function burstHearts(amount) {
  for (let i = 0; i < amount; i += 1) {
    setTimeout(createHeart, i * 55);
  }
}

function startFireworks() {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animationId;

  function resize() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  function launch() {
    const x = Math.random() * window.innerWidth;
    const y = window.innerHeight * (0.16 + Math.random() * 0.5);
    const hue = 320 + Math.random() * 45;

    for (let i = 0; i < 70; i += 1) {
      const angle = (Math.PI * 2 * i) / 70;
      const speed = 1.5 + Math.random() * 4.5;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 90 + Math.random() * 35,
        hue
      });
    }
  }

  function animate() {
    ctx.fillStyle = "rgba(67, 9, 34, 0.14)";
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.025;
      p.vx *= 0.992;
      p.life -= 1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 100%, 78%, ${Math.max(0, p.life / 120)})`;
      ctx.fill();
    });

    particles = particles.filter((p) => p.life > 0);
    animationId = requestAnimationFrame(animate);
  }

  launch();
  setInterval(() => {
    if (document.getElementById("finale").classList.contains("active")) launch();
  }, 900);

  cancelAnimationFrame(animationId);
  animate();
}
