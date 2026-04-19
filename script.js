let menu = document.getElementById("menu");
let game = document.getElementById("game");
let startBtn = document.getElementById("startBtn");

let settingsBtn = document.getElementById("settingsBtn");
let settingsPanel = document.getElementById("settingsPanel");
let musicToggle = document.getElementById("musicToggle");

let music = document.getElementById("bgMusic");

let board = document.getElementById("board");
let movesText = document.getElementById("moves");
let timerText = document.getElementById("timer");
let message = document.getElementById("message");

let bubble = document.getElementById("bubble");

let winEffect = document.getElementById("winEffect");
let loseEffect = document.getElementById("loseEffect");

let cardsArray = ["🍎","🍎","🍌","🍌","🍇","🍇","🍒","🍒"];

let firstCard = null;
let secondCard = null;
let lock = false;
let moves = 0;
let matched = 0;
let timer = 0;
let interval;
let started = false;

/* CHARACTER */
function say(text) {
  bubble.textContent = text;
}

/* START */
startBtn.addEventListener("click", () => {
  menu.classList.add("hidden");
  game.classList.remove("hidden");
  createBoard();

  say("Good luck!");

  if (musicToggle.checked) {
    music.play();
  }
});

/* SETTINGS */
settingsBtn.addEventListener("click", () => {
  settingsPanel.classList.remove("hidden");
});

function closeSettings() {
  settingsPanel.classList.add("hidden");
}

/* TIMER */
function startTimer() {
  interval = setInterval(() => {
    timer++;
    timerText.textContent = "Time: " + timer + "s";
  }, 1000);
}

/* SHUFFLE */
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

/* BOARD */
function createBoard() {
  board.innerHTML = "";
  let shuffled = shuffle(cardsArray);

  shuffled.forEach(value => {
    let card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = value;
    card.textContent = "?";
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

/* FLIP */
function flipCard() {
  if (lock || this === firstCard) return;

  if (!started) {
    startTimer();
    started = true;
  }

  this.textContent = this.dataset.value;

  if (!firstCard) {
    firstCard = this;
  } else {
    secondCard = this;
    lock = true;

    moves++;
    movesText.textContent = "Moves: " + moves;

    checkMatch();
  }
}

/* MATCH */
function checkMatch() {
  if (firstCard.dataset.value === secondCard.dataset.value) {
    matched += 2;
    say("Excellent!");

    if (matched === cardsArray.length) {
      clearInterval(interval);
      message.textContent = "🎉 You Won!";
      say("Amazing!");

      music.pause();

      winEffect.classList.remove("hidden");

      // glow particles
      for (let i = 0; i < 20; i++) {
        let star = document.createElement("div");
        star.textContent = "✨";
        star.style.position = "absolute";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        document.body.appendChild(star);

        setTimeout(() => star.remove(), 1500);
      }
    }

    resetTurn();
  } else {
    say("Failed!");

    setTimeout(() => {
      firstCard.textContent = "?";
      secondCard.textContent = "?";
      resetTurn();
    }, 700);
  }
}

/* RESET */
function resetTurn() {
  firstCard = null;
  secondCard = null;
  lock = false;
}

/* RESTART */
function restartGame() {
  clearInterval(interval);

  timer = 0;
  moves = 0;
  matched = 0;
  started = false;

  timerText.textContent = "Time: 0s";
  movesText.textContent = "Moves: 0";

  say("Try again!");

  winEffect.classList.add("hidden");
  loseEffect.classList.remove("hidden");

  setTimeout(() => {
    loseEffect.classList.add("hidden");
  }, 1200);

  createBoard();
}