const TARGET_YEAR = 2027;

const welcomeScreen = document.getElementById("welcome-screen");
const vaultScreen = document.getElementById("vault-screen");
const openVaultBtn = document.getElementById("open-vault-btn");
const backToWelcomeBtn = document.getElementById("back-to-welcome");
const lettersGrid = document.getElementById("letters-grid");

const modal = document.getElementById("letter-modal");
const letterSheet = modal.querySelector(".letter-sheet");
const closeModalBtn = document.getElementById("close-modal");
const modalMonth = document.getElementById("modal-month");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalExtra = document.getElementById("modal-extra");

const toast = document.getElementById("toast");
const secretTrigger = document.getElementById("secret-trigger");

// GitHub deploy se pehle false rakhein
let testUnlockAll = false;
let secretClicks = 0;
let clickTimer;

function isMonthUnlocked(monthIndex) {
  if (testUnlockAll) return true;
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  return year > TARGET_YEAR || (year === TARGET_YEAR && month >= monthIndex);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function renderLetters() {
  lettersGrid.innerHTML = "";

  LETTERS_2027.forEach((letter, index) => {
    const monthIndex = letter.month - 1;
    const unlocked = isMonthUnlocked(monthIndex);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `dossier-card ${unlocked ? "unlocked" : "locked"}`;
    card.setAttribute("aria-disabled", String(!unlocked));

    const num = String(index + 1).padStart(2, "0");
    card.innerHTML = `
      <div class="card-top">
        <span>NO. ${num}</span>
        <span>${unlocked ? "OPEN" : "SEALED"}</span>
      </div>
      <h3 class="card-month">${letter.monthName}</h3>
      <span class="card-status">${unlocked ? "Read note" : `Unlocks ${letter.monthName} 1`}</span>
    `;

    card.addEventListener("click", () => {
      if (unlocked) {
        openLetter(letter);
      } else {
        showToast(`${letter.monthName} stays sealed until ${letter.monthName} 1, ${TARGET_YEAR}.`);
      }
    });

    lettersGrid.appendChild(card);
  });
}

function openLetter(letter) {
  modalMonth.textContent = `${letter.monthName} ${TARGET_YEAR}`;
  modalTitle.textContent = letter.title;
  modalBody.textContent = letter.letter
    ? `${letter.body}\n\n────────────────────\n\n${letter.letter}`
    : letter.body;
  modalExtra.textContent = letter.extra;

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  if (letterSheet) letterSheet.scrollTop = 0;
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

openVaultBtn.addEventListener("click", () => {
  welcomeScreen.classList.remove("active");
  vaultScreen.classList.add("active");
  renderLetters();
});

backToWelcomeBtn.addEventListener("click", () => {
  vaultScreen.classList.remove("active");
  welcomeScreen.classList.add("active");
});

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

if (secretTrigger) {
  secretTrigger.addEventListener("click", () => {
    secretClicks++;
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => { secretClicks = 0; }, 1000);

    if (secretClicks === 3) {
      testUnlockAll = !testUnlockAll;
      secretClicks = 0;
      renderLetters();
      showToast(testUnlockAll ? "Preview ON: All 12 unlocked." : "Preview OFF: Date lock active.");
    }
  });
}

// Stars + cross-fade moon moods
const starsLayer = document.getElementById("stars-layer");
const moonsLayer = document.getElementById("moons-layer");

if (starsLayer) {
  const starCount = 55;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.className = "star";
    const size = (Math.random() * 2.2 + 1).toFixed(1);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${(Math.random() * 92).toFixed(1)}%`;
    star.style.left = `${(Math.random() * 100).toFixed(1)}%`;
    star.style.setProperty("--dur", `${(Math.random() * 4 + 2.8).toFixed(1)}s`);
    star.style.setProperty("--delay", `${(Math.random() * 5).toFixed(1)}s`);
    starsLayer.appendChild(star);
  }
}

if (moonsLayer) {
  const phases = [
    "phase-crescent",
    "phase-quarter",
    "phase-full",
    "phase-dusk",
    "phase-amber",
    "phase-silver"
  ];
  const slots = [
    { top: "9%", left: "7%", size: 78 },
    { top: "14%", left: "79%", size: 96 },
    { top: "46%", left: "5%", size: 68 },
    { top: "54%", left: "86%", size: 84 },
    { top: "76%", left: "14%", size: 74 },
    { top: "78%", left: "74%", size: 64 }
  ];

  const moonNodes = slots.map((slot) => {
    const el = document.createElement("div");
    el.className = "sky-moon";
    el.style.top = slot.top;
    el.style.left = slot.left;
    el.style.width = `${slot.size}px`;
    el.style.height = `${slot.size}px`;
    moonsLayer.appendChild(el);
    return el;
  });

  function pulseRandomMoon() {
    const el = moonNodes[Math.floor(Math.random() * moonNodes.length)];
    const phase = phases[Math.floor(Math.random() * phases.length)];
    const dx = `${((Math.random() - 0.5) * 44).toFixed(0)}px`;
    const dy = `${((Math.random() - 0.5) * 28).toFixed(0)}px`;
    const opacity = (Math.random() * 0.35 + 0.45).toFixed(2);

    el.className = `sky-moon ${phase}`;
    el.style.setProperty("--dx", dx);
    el.style.setProperty("--dy", dy);
    el.style.setProperty("--moon-opacity", opacity);

    requestAnimationFrame(() => el.classList.add("visible"));

    setTimeout(() => {
      el.classList.remove("visible");
    }, 3400);
  }

  pulseRandomMoon();
  setTimeout(pulseRandomMoon, 1200);
  setInterval(pulseRandomMoon, 2400);
}