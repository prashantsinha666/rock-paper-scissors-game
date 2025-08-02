const options = ["rock", "paper", "scissors"];
let userScore = 0;
let compScore = 0;
let round = 1;

function startGame() {
  document.getElementById("home").classList.remove("active");
  document.getElementById("game").classList.add("active");
  resetUI();
}

function play(userChoice) {
  if (round > 5) return;

  const compChoice = options[Math.floor(Math.random() * options.length)];
  let result = `Round ${round}:\nYou chose: ${userChoice}\nComputer chose: ${compChoice}\n`;

  if (userChoice === compChoice) {
    result += "⚖️ It's a draw!\n";
  } else if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
  ) {
    result += "✅ You won this round!\n";
    userScore++;
  } else {
    result += "❌ You lost this round!\n";
    compScore++;
  }

  if (round === 5) {
    result += "\n🏁 Game Over!\n";
    if (userScore > compScore) {
      result += `🎉 Final Result: YOU WIN! 🏆`;
    } else if (compScore > userScore) {
      result += `💔 Final Result: YOU LOSE!`;
    } else {
      result += `🤝 Final Result: IT'S A TIE!`;
    }
    document.getElementById("after-game-buttons").style.display = "block";
  }

  document.getElementById("output").textContent = result;
  round++;
}

function resetGame() {
  userScore = 0;
  compScore = 0;
  round = 1;
  resetUI();
}

function resetUI() {
  document.getElementById("output").textContent = "Round 1: Make your move!";
  document.getElementById("after-game-buttons").style.display = "none";
}

function goHome() {
  document.getElementById("game").classList.remove("active");
  document.getElementById("home").classList.add("active");
  resetGame();
}
