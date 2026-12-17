// script.js

const choices = ['rock', 'paper', 'scissors'];
const outcomeMatrix = {
  rock:     { rock: 0, paper: -1, scissors: 1 },
  paper:    { rock: 1, paper: 0, scissors: -1 },
  scissors: { rock: -1, paper: 1, scissors: 0 }
};

const gameArea = document.getElementById('game');
const resultDiv = document.getElementById('result');

function getComputerChoice() {
  const idx = Math.floor(Math.random() * choices.length);
  return choices[idx];
}

function determineWinner(user, computer) {
  const score = outcomeMatrix[user][computer];
  if (score === 1) return 'You win!';
  if (score === -1) return 'Computer wins!';
  return "It's a tie!";
}

function play(userChoice) {
  const computerChoice = getComputerChoice();
  const message = `${userChoice.charAt(0).toUpperCase() + userChoice.slice(1)} vs ${computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)} → ${determineWinner(userChoice, computerChoice)}`;
  resultDiv.textContent = message;
}

// Attach click listeners
gameArea.querySelectorAll('.choice').forEach(el => {
  el.addEventListener('click', () => play(el.dataset.shape));
});
