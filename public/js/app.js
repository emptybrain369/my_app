const startBtn = document.getElementById('startBtn');
const exitBtn = document.getElementById('exitBtn');
const referenceText = document.getElementById('referenceText');
const inputArea = document.getElementById('inputArea');
const timerDisplay = document.getElementById('timer');
const totalWordsDisplay = document.getElementById('totalWords');
const correctWordsDisplay = document.getElementById('correctWords');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const container = document.querySelector('.container');

const referenceTexts = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing speed tests are fun and challenging.",
  "Practice makes perfect in any skill.",
  "Consistency is key to improving typing skills.",
  "Accuracy matters more than speed."
];

let currentSentenceIndex = -1;
let timeLeft = 60;
let timer;
let isRunning = false;

function getRandomSentenceIndex() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * referenceTexts.length);
  } while (randomIndex === currentSentenceIndex && referenceTexts.length > 1);
  return randomIndex;
}

function loadSentence(index) {
  referenceText.innerHTML = referenceTexts[index]
    .split(' ')
    .map(word => `<span>${word}</span>`)
    .join(' ');
}

function resetTest() {
  clearInterval(timer);
  timeLeft = 60;
  timerDisplay.innerText = timeLeft;
  inputArea.value = '';
  totalWordsDisplay.innerText = '0';
  correctWordsDisplay.innerText = '0';
  wpmDisplay.innerText = '0';
  accuracyDisplay.innerText = '0';
  isRunning = false;
  inputArea.disabled = true;

  document.querySelectorAll('#referenceText span').forEach(span => {
    span.classList.remove('incorrect');
  });
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.innerText = timeLeft;
    updateLiveStats();
    if (timeLeft <= 0) {
      clearInterval(timer);
      endTest();
    }
  }, 1000);
}

function updateLiveStats() {
  const typedText = inputArea.value.trim();
  const typedWords = typedText.split(/\s+/);
  const refWords = referenceTexts[currentSentenceIndex].split(/\s+/);
  const spans = document.querySelectorAll('#referenceText span');

  let correctWords = 0;
  spans.forEach((span, index) => {
    const typedWord = typedWords[index];
    if (typedWord === undefined) {
      span.classList.remove('correct', 'incorrect');
    } else if (typedWord === refWords[index]) {
      span.classList.add('correct');
      span.classList.remove('incorrect');
      correctWords++;
    } else {
      span.classList.add('incorrect');
      span.classList.remove('correct');
    }
  });

  const totalWords = typedWords.filter(w => w.length > 0).length;
  const elapsedTime = 60 - timeLeft || 1;
  const wpm = Math.round((totalWords / elapsedTime) * 60);
  const accuracy = totalWords ? Math.round((correctWords / totalWords) * 100) : 0;

  totalWordsDisplay.innerText = totalWords;
  correctWordsDisplay.innerText = correctWords;
  wpmDisplay.innerText = isNaN(wpm) ? 0 : wpm;
  accuracyDisplay.innerText = accuracy;
}

function endTest() {
  inputArea.disabled = true;
  isRunning = false;
  updateLiveStats();
}

startBtn.addEventListener('click', () => {
  currentSentenceIndex = getRandomSentenceIndex();
  loadSentence(currentSentenceIndex);
  resetTest();
  inputArea.disabled = false;
  inputArea.focus();
  startTimer();
  isRunning = true;
  startBtn.textContent = "Restart";
});

exitBtn.addEventListener('click', () => {
  container.innerHTML = `
    <h2>Typing Test Closed</h2>
    <p>Thank you for using the app.</p>
  `;
});

inputArea.addEventListener('input', updateLiveStats);
inputArea.addEventListener('paste', e => e.preventDefault());

referenceText.innerText = "Click 'Start' to begin the test.";
inputArea.disabled = true;
