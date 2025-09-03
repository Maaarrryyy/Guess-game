"use strict";

const input = document.querySelector("#user-input");
const guessMessage = document.querySelector(".guess");
const checkButton = document.querySelector("#check-btn");
const remainChances = document.querySelector(".chances");

let randomNum = 0;
let chances = 0;
let isOver = false; // <-- состояние игры

function initGame() {
  randomNum = Math.floor(Math.random() * 100) + 1; // 1..100
  chances = 10;
  isOver = false;

  remainChances.textContent = chances;
  guessMessage.textContent = "";
  guessMessage.style.color = "#333";

  input.disabled = false;
  input.value = "";
  input.focus();

  checkButton.textContent = "Check";
}

function setMessage(text, color = "#333") {
  guessMessage.textContent = text;
  guessMessage.style.color = color;
}

function handleGuess() {
  // если игра окончена — любой клик/Enter = перезапуск
  if (isOver) {
    initGame();
    return;
  }

  // валидация ввода
  const raw = input.value.trim();
  const value = Number(raw);

  // не число / пусто / дробь / вне диапазона
  const isInteger = Number.isInteger(value);
  if (!isInteger || value < 1 || value > 100) {
    setMessage("⚠️ Введите целое число от 1 до 100", "#DE0611");
    return;
  }

  // валидная попытка — тратим шанс
  chances -= 1;
  remainChances.textContent = chances;

  if (value === randomNum) {
    setMessage("🎉 Верно! Ты угадал(а) число!", "#2E7D32");
    input.disabled = true;
    checkButton.textContent = "Replay";
    isOver = true;
    return;
  }

  // подсказка
  setMessage(
    value > randomNum ? "📈 Слишком много" : "📉 Слишком мало",
    "#333"
  );

  // проигрыш
  if (chances === 0) {
    setMessage(`❌ Ты проиграл(а). Число было: ${randomNum}`, "#DE0611");
    input.disabled = true;
    checkButton.textContent = "Replay";
    isOver = true;
  }

  // очистка поля для следующей попытки
  input.value = "";
  input.focus();
}

checkButton.addEventListener("click", handleGuess);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleGuess();
});

initGame();
