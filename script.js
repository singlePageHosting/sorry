/* ============================================================
   script.js — Sorry Website Logic
   ============================================================ */

/* ── Floating Petals ── */
const petalEmojis = ['🌸', '🌺', '💮', '🌷', '🌼', '💕'];
const container   = document.getElementById('petals');

function spawnPetal() {
  const el   = document.createElement('span');
  el.classList.add('petal');
  el.textContent      = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
  el.style.left       = Math.random() * 100 + 'vw';
  el.style.animationDuration  = (6 + Math.random() * 8) + 's';
  el.style.animationDelay     = (Math.random() * 5)     + 's';
  el.style.fontSize   = (1 + Math.random() * 1.2) + 'rem';
  container.appendChild(el);
  setTimeout(() => el.remove(), 15000);
}

setInterval(spawnPetal, 600);
for (let i = 0; i < 10; i++) spawnPetal(); // initial burst

/* ── No-Button Escape Logic ── */
const noBtn   = document.getElementById('noBtn');
const noHint  = document.getElementById('noHint');

const hints = [
  "Nuh-uh 🙈",
  "Nice try! 😌",
  "That button is shy 🌸",
  "Nooo, come back! 🥺",
  "It doesn't want to be clicked 💕",
  "Wrong direction! 😄",
  "Almost… not really 😅",
  "She's too precious for 'No' 🌷",
];
let hintIdx    = 0;
let escapeCount = 0;

// Keep the No button in normal flow until first hover
noBtn.style.position = 'relative';
noBtn.style.transition = 'none';
let noInitialized = false;

function runAwayNo(event) {
  if (event) event.preventDefault();

  escapeCount++;
  const vpW = window.innerWidth;
  const vpH = window.innerHeight;

  // Switch from in-flow to fixed on first escape
  if (!noInitialized) {
    noInitialized = true;
    noBtn.style.position = 'fixed';
  }

  // Make sure it stays within viewport
  const maxX = vpW  - noBtn.offsetWidth  - 20;
  const maxY = vpH  - noBtn.offsetHeight - 20;

  let newX, newY;
  // Try a few positions that are far from current
  const rect = noBtn.getBoundingClientRect();
  let tries = 0;
  do {
    newX = 20 + Math.random() * maxX;
    newY = 20 + Math.random() * maxY;
    tries++;
  } while (
    tries < 15 &&
    Math.abs(newX - rect.left) < 120 &&
    Math.abs(newY - rect.top)  < 80
  );

  noBtn.style.position = 'fixed';
  noBtn.style.left     = newX + 'px';
  noBtn.style.top      = newY + 'px';
  noBtn.style.zIndex   = 9998;

  // Wiggle animation
  noBtn.style.transform = 'scale(0.9) rotate(8deg)';
  setTimeout(() => { noBtn.style.transform = 'scale(1) rotate(0deg)'; }, 200);

  // Cycle hints
  noHint.textContent = hints[hintIdx % hints.length];
  hintIdx++;

  // Shrink button slightly after many attempts (playful)
  if (escapeCount > 6) {
    const scale = Math.max(0.6, 1 - escapeCount * 0.04);
    noBtn.style.fontSize  = (scale * 1.15) + 'rem';
    noBtn.style.padding   = `${scale * 16}px ${scale * 44}px`;
  }
}

/* ── Yes Button ── */
function handleYes() {
  // Hide the forgive section
  document.querySelector('.forgive-section').style.display = 'none';

  // Hide no button
  noBtn.style.display = 'none';

  // Show celebration
  const cel = document.getElementById('celebrate');
  cel.style.display = 'block';

  // Try to play audio automatically
  const audio = document.getElementById('sorryAudio');
  audio.play().catch(() => {}); // user gesture may be needed on some browsers

  // Confetti burst
  spawnConfetti();
  setTimeout(spawnConfetti, 400);
  setTimeout(spawnConfetti, 800);

  // Scroll to celebration
  cel.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ── Confetti ── */
const colors = ['#e8639a', '#f9a8c9', '#c9a8e8', '#ffe4ef', '#fff0aa', '#a8e8c9'];

function spawnConfetti() {
  for (let i = 0; i < 30; i++) {
    const dot = document.createElement('div');
    dot.classList.add('confetti-dot');
    dot.style.left            = Math.random() * 100 + 'vw';
    dot.style.top             = Math.random() * 40  + 'vh';
    dot.style.background      = colors[Math.floor(Math.random() * colors.length)];
    dot.style.animationDelay  = (Math.random() * 0.5) + 's';
    dot.style.width = dot.style.height = (6 + Math.random() * 10) + 'px';
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 2500);
  }
}
