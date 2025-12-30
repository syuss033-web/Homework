const target = document.getElementById("target");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const playArea = document.getElementById("playArea");

let score = 0;
let time = 30;
let timer;

function randomPosition() {
  const maxX = playArea.clientWidth - 40;
  const maxY = playArea.clientHeight - 40;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  target.style.left = x + "px";
  target.style.top = y + "px";
}

target.addEventListener("click", () => {
  score++;
  scoreText.textContent = score;
  randomPosition();
});

startBtn.addEventListener("click", () => {
  score = 0;
  time = 30;
  scoreText.textContent = score;
  timeText.textContent = time;
  target.style.display = "block";
  randomPosition();

  clearInterval(timer);
  timer = setInterval(() => {
    time--;
    timeText.textContent = time;

    if (time === 0) {
      clearInterval(timer);
      target.style.display = "none";
      alert("遊戲結束！你的分數是：" + score);
    }
  }, 1000);
});