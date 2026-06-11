const canvas = document.querySelector("#nightCanvas");
const ctx = canvas.getContext("2d");
const DPR = Math.min(window.devicePixelRatio || 1, 2);
let drops = [];
let glow = [];

function resizeCanvas() {
  canvas.width = Math.floor(window.innerWidth * DPR);
  canvas.height = Math.floor(window.innerHeight * DPR);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  const dropCount = Math.floor(window.innerWidth / 9);
  drops = Array.from({ length: dropCount }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    length: 18 + Math.random() * 38,
    speed: 1.2 + Math.random() * 2.4,
    alpha: 0.06 + Math.random() * 0.18,
  }));

  glow = Array.from({ length: 16 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: 80 + Math.random() * 180,
    hue: Math.random() > 0.5 ? "255, 208, 108" : "112, 227, 255",
    alpha: 0.025 + Math.random() * 0.045,
    drift: 0.15 + Math.random() * 0.25,
  }));
}

function drawNight() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  glow.forEach((orb) => {
    orb.y += orb.drift;
    if (orb.y - orb.radius > window.innerHeight) orb.y = -orb.radius;

    const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
    gradient.addColorStop(0, `rgba(${orb.hue}, ${orb.alpha})`);
    gradient.addColorStop(1, `rgba(${orb.hue}, 0)`);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.lineWidth = 1;
  drops.forEach((drop) => {
    ctx.strokeStyle = `rgba(210, 238, 255, ${drop.alpha})`;
    ctx.beginPath();
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x - drop.length * 0.18, drop.y + drop.length);
    ctx.stroke();

    drop.y += drop.speed;
    drop.x -= drop.speed * 0.18;
    if (drop.y > window.innerHeight + drop.length) {
      drop.y = -drop.length;
      drop.x = Math.random() * window.innerWidth;
    }
  });

  requestAnimationFrame(drawNight);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const quotes = [
  {
    text: "你知道嗎？便利商店最亮的時候，通常是城市最孤單的時候。",
    credit: "林以晴",
  },
  {
    text: "我不是每天都來。我只是每次想起你的時候，剛好都在凌晨兩點十七分。",
    credit: "沈彧",
  },
  {
    text: "如果夏天一定會結束，那我們至少要在天亮以前，把話說完。",
    credit: "林以晴",
  },
];

const quoteText = document.querySelector("#quoteText");
const quoteCredit = document.querySelector("#quoteCredit");
let quoteIndex = 0;

function rotateQuote() {
  quoteText.classList.add("is-changing");
  window.setTimeout(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteText.textContent = quotes[quoteIndex].text;
    quoteCredit.textContent = quotes[quoteIndex].credit;
    quoteText.classList.remove("is-changing");
  }, 380);
}

function handleParallax() {
  const scrollY = window.scrollY;
  document.querySelectorAll("[data-parallax]").forEach((item) => {
    const depth = Number(item.dataset.parallax || 0);
    item.style.transform = `translateY(${scrollY * depth * -1}px)`;
  });
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("scroll", handleParallax, { passive: true });

resizeCanvas();
drawNight();
window.setInterval(rotateQuote, 4300);
