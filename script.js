const timerRoot = document.querySelector(".timer");
const backgroundAudio = document.getElementById("background-audio");
const countdownFields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

function updateCountdown() {
  if (!timerRoot) {
    return;
  }

  const targetDate = new Date(timerRoot.dataset.target).getTime();
  const now = Date.now();
  const diff = Math.max(targetDate - now, 0);

  const seconds = Math.floor(diff / 1000) % 60;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  countdownFields.days.textContent = String(days).padStart(2, "0");
  countdownFields.hours.textContent = String(hours).padStart(2, "0");
  countdownFields.minutes.textContent = String(minutes).padStart(2, "0");
  countdownFields.seconds.textContent = String(seconds).padStart(2, "0");
}

function spawnConfettiBatch(totalPieces) {
  const layer = document.querySelector(".confetti-layer");
  if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const palette = ["#F7B6D2", "#C7A6FF", "#EBD8FF", "#FFF5FA", "#F2C6E6"];

  for (let index = 0; index < totalPieces; index += 1) {
    const piece = document.createElement("span");
    const size = `${Math.random() * 0.45 + 0.45}rem`;
    const drift = `${(Math.random() - 0.5) * 180}px`;
    const duration = `${Math.random() * 2.4 + 3.6}s`;
    const delay = `${Math.random() * 0.9}s`;

    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.width = size;
    piece.style.height = `${parseFloat(size) * 1.4}rem`;
    piece.style.background = palette[index % palette.length];
    piece.style.setProperty("--drift", drift);
    piece.style.animationDuration = duration;
    piece.style.animationDelay = delay;

    layer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

function startConfettiFall() {
  const initialBurst = window.innerWidth < 640 ? 18 : 30;
  const ongoingBurst = window.innerWidth < 640 ? 6 : 10;

  spawnConfettiBatch(initialBurst);

  window.setInterval(() => {
    if (document.hidden) {
      return;
    }

    spawnConfettiBatch(ongoingBurst);
  }, 1400);
}

function enableBackgroundMusic() {
  if (!backgroundAudio) {
    return;
  }

  backgroundAudio.volume = 0.34;

  const tryPlay = async () => {
    try {
      await backgroundAudio.play();
      window.removeEventListener("pointerdown", tryPlay);
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("keydown", tryPlay);
    } catch (error) {
      // Browser autoplay policy may block playback until interaction.
    }
  };

  tryPlay();
  window.addEventListener("pointerdown", tryPlay);
  window.addEventListener("touchstart", tryPlay);
  window.addEventListener("keydown", tryPlay);
}

function enhanceForm() {
  const form = document.querySelector(".rsvp-form");
  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector(".submit-button");

    if (button) {
      button.textContent = "Ուղարկված է";
      button.disabled = true;
    }
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);
startConfettiFall();
enableBackgroundMusic();
enhanceForm();
