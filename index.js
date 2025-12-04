function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getComputerChoice() {
  let choice = getRandomInt(3);
  return ["rock", "paper", "scissors"][choice];
}

let humanScore = 0;
let computerScore = 0;

const resultDiv = document.querySelector("#result");
const resetBtn = document.querySelector("#reset");

function resetGame() {
  humanScore = 0;
  computerScore = 0;
  resultDiv.textContent = "";
}

function checkWinner() {
  if (humanScore === 5) {
    resultDiv.textContent = "🎉 Νίκησες το παιχνίδι!";
    return true;
  }
  if (computerScore === 5) {
    resultDiv.textContent = "💀 Ο υπολογιστής κέρδισε.";
    return true;
  }
  return false;
}

function playRound(humanChoice, computerChoice) {
  // Αν ήδη έχει τελειώσει το παιχνίδι -> αγνόησε τα κλικ
  if (humanScore >= 5 || computerScore >= 5) return;

  if (humanChoice === computerChoice) {
    resultDiv.textContent = "Ισοπαλία!";
    return;
  }

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    resultDiv.textContent = `Κέρδισες τον γύρο! (${humanScore} - ${computerScore})`;
  } else {
    computerScore++;
    resultDiv.textContent = `Έχασες τον γύρο. (${humanScore} - ${computerScore})`;
  }

  checkWinner(); // Εμφανίζει άμεσα τον νικητή
}

// --- Event listeners ---
document.querySelector("#b1").addEventListener("click", () => {
  playRound("rock", getComputerChoice());
});

document.querySelector("#b2").addEventListener("click", () => {
  playRound("paper", getComputerChoice());
});

document.querySelector("#b3").addEventListener("click", () => {
  playRound("scissors", getComputerChoice());
});

resetBtn.addEventListener("click", resetGame);
