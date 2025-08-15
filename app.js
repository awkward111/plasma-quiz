// ================================
// Plasma Quiz — app.js
// No frameworks. Accessible & centered.
// ================================

const QUESTIONS = [
  {
    question: "What is Plasma?",
    options: [
      "A platform for NFT games",
      "A high-performance Layer 1 blockchain for global stablecoin payments",
      "A decentralized exchange for altcoins"
    ],
    correctIndex: 1
  },
  {
    question: "Why did Plasma grab the stablecoin industry’s attention?",
    options: [
      "Because it uses PoW mining",
      "Thanks to zero-fee USD₮ transfers, custom gas tokens, private payments, and high throughput",
      "Because it runs only on its own programming language"
    ],
    correctIndex: 1
  },
  {
    question: "Why is Plasma efficient for high-volume, low-cost payments?",
    options: [
      "Because it’s based on Proof-of-Stake",
      "Because its infrastructure is optimized for the scale, speed, and reliability that stablecoins demand",
      "Because it uses a separate consensus layer"
    ],
    correctIndex: 1
  },
  {
    question: "Which native features are included in Plasma?",
    options: [
      "NFT auctions and credit lines",
      "Stablecoin contracts, zero fees for USD₮, custom gas tokens, private payments",
      "A DEX aggregator and mining functions"
    ],
    correctIndex: 1
  },
  {
    question: "What liquidity volume is expected for Plasma at launch?",
    options: ["$100 thousand", "Over $1 million", "Over $1 billion"],
    correctIndex: 2
  },
  {
    question: "Is Plasma fully EVM-compatible?",
    options: [
      "No, it uses its own VM",
      "Yes, with support for Foundry, Hardhat, MetaMask, and all major EVM tools",
      "Only partially compatible"
    ],
    correctIndex: 1
  },
  {
    question: "What’s included in the integrated infrastructure for stablecoin developers?",
    options: [
      "Only smart contracts",
      "Card programs, on/off-ramp, stablecoin orchestration, risk and compliance tools from third-party providers",
      "Only mining APIs"
    ],
    correctIndex: 1
  },
  {
    question: "What is Plasma’s built-in Bitcoin bridge?",
    options: [
      "A BTC/USD exchange",
      "A native, trust-minimized bridge to move BTC into the EVM environment without centralized custodians",
      "A vault for storing BTC"
    ],
    correctIndex: 1
  },
  {
    question: "Where does the “Explore The Docs” link lead?",
    options: [
      "To the project’s homepage",
      "To the technical documentation about Plasma’s architecture and features",
      "To the developers’ Twitter account"
    ],
    correctIndex: 1
  },
  {
    question: "What does “Build On Plasma” mean?",
    options: [
      "The ability to build apps on Plasma using developer guides",
      "A way to participate in the ICO",
      "Buying Plasma’s hardware equipment"
    ],
    correctIndex: 0
  }
];

// ---------- State ----------
let shuffled = [];
let currentIndex = 0;
let selections = []; // selected option index per question

// ---------- DOM ----------
const introScreen = document.getElementById('intro-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const counterEl = document.getElementById('counter');
const liveRegion = document.getElementById('live-region');
const questionTitle = document.getElementById('quiz-title');
const optionsWrap = document.getElementById('options');

const resultsSummary = document.getElementById('results-summary');
const resultsMsg = document.getElementById('results-msg');

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', handleNext);
restartBtn.addEventListener('click', startQuiz);

// ---------- Utils ----------
/** Fisher–Yates shuffle (pure, returns new array) */
function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor((Math.random() * (i + 1)));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function setScreen(activeId) {
  [introScreen, quizScreen, resultsScreen].forEach(sec => {
    const isActive = sec.id === activeId;
    sec.hidden = !isActive;
    sec.classList.toggle('is-active', isActive);
  });
}

function announce(text) {
  counterEl.textContent = text;
  liveRegion.textContent = text;
}

/* Results message per requested ranges */
function getResultMessage(score, total) {
  if (score >= 1 && score <= 3) {
    return `You're just getting started. Give it another try!`;
  } else if (score >= 4 && score <= 5) {
    return `Not bad! You're learning the basics.`;
  } else if (score >= 6 && score <= 7) {
    return `Good work! You know quite a bit.`;
  } else if (score >= 8 && score <= 10) {
    return `Great job! You really know Plasma.`;
  } else {
    return `Looks like you got 0. Time for a fresh start!`;
  }
}

// ---------- Flow ----------
function startQuiz() {
  shuffled = shuffle(QUESTIONS);
  currentIndex = 0;
  selections = new Array(shuffled.length).fill(null);

  setScreen('quiz-screen');
  renderQuestion();
}

function renderQuestion() {
  const q = shuffled[currentIndex];

  // Counter + live announcement
  announce(`Question ${currentIndex + 1} of ${shuffled.length}`);

  // Question text
  questionTitle.textContent = q.question;

  // Build options
  optionsWrap.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const id = `q${currentIndex}-opt${idx}`;

    const label = document.createElement('label');
    label.className = 'option';
    label.setAttribute('for', id);

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `q${currentIndex}`;
    input.id = id;
    input.value = String(idx);
    input.required = true;
    input.checked = selections[currentIndex] === idx;
    input.addEventListener('change', () => handleOptionSelect(idx));

    const bullet = document.createElement('span');
    bullet.className = 'bullet';
    const text = document.createElement('span');
    text.className = 'label';
    text.textContent = opt;

    label.appendChild(input);
    label.appendChild(bullet);
    label.appendChild(text);
    optionsWrap.appendChild(label);
  });

  // Next button label + disabled state
  const isLast = currentIndex === shuffled.length - 1;
  nextBtn.textContent = isLast ? 'finish quiz' : 'Next';
  nextBtn.disabled = selections[currentIndex] === null;

  // Focus management: move focus to the question heading
  setTimeout(() => {
    questionTitle.focus();
  }, 0);
}

function handleOptionSelect(index) {
  selections[currentIndex] = index;
  nextBtn.disabled = false;
}

function handleNext() {
  if (currentIndex >= shuffled.length - 1) {
    finishQuiz();
    return;
  }
  currentIndex += 1;
  renderQuestion();
}

function finishQuiz() {
  const total = shuffled.length;
  let correct = 0;
  for (let i = 0; i < total; i++) {
    if (selections[i] === shuffled[i].correctIndex) correct++;
  }
  renderResults(correct, total);
}

function renderResults(correct, total) {
  const pct = Math.round((correct / total) * 100);
  resultsSummary.textContent = `${correct}/${total} — ${pct}%`;
  resultsMsg.textContent = getResultMessage(correct, total);
  setScreen('results-screen');
}

// Initial view
(function init() {
  setScreen('intro-screen');
  // keyboard start from intro
  document.addEventListener('keydown', (e) => {
    const introVisible = !introScreen.hidden;
    if (introVisible && (e.key === 'Enter' || e.key === ' ')) {
      if (document.activeElement === startBtn || introScreen.contains(document.activeElement)) {
        e.preventDefault();
        startQuiz();
      }
    }
  });
})();
