function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getComputerChoice() {
  let choice = getRandomInt(3);

  switch (choice) {
    case 0:
      return "rock";
    case 1:
      return "paper";
    case 2:
      return "scissors";
  }
}

let humanScore = 0;
let computerScore = 0;

const button1 = document.querySelector("#b1");
const button2 = document.querySelector("#b2");
const button3 = document.querySelector("#b3");

let result = document.querySelector("#result");
let users = document.querySelector("#users");
let computers = document.querySelector("#computers");

function resetGame() {
  humanScore = 0;
  computerScore = 0;
  result.textContent = "";
  users.textContent = "Your Score: 0";
  computers.textContent = "Computer's Score: 0";

  button1.disabled = false;
  button2.disabled = false;
  button3.disabled = false;
}

function checkWinner() {
  if (humanScore === 5) {
    result.textContent = "You win!";
    humanScore = 0;
    computerScore = 0;
    button1.disabled = true;
    button2.disabled = true;
    button3.disabled = true;

    return true;
  }
  if (computerScore === 5) {
    result.textContent = "You lose!";
    humanScore = 0;
    computerScore = 0;
    button1.disabled = true;
    button2.disabled = true;
    button3.disabled = true;
    return true;
  }
  return false;
}

function playRound(humanChoice, computerChoice) {
  let lowerHumanChoice = humanChoice.toLowerCase();

  if (lowerHumanChoice === computerChoice) {
    result.textContent = "It's a tie!";
    return;
  }

  switch (lowerHumanChoice) {
    case "rock":
      if (computerChoice === "paper") {
        result.textContent = "You lose! Paper beats Rock.";
        computerScore++;
        break;
      } else {
        result.textContent = "You win! Rock beats Scissors.";
        humanScore++;
        break;
      }
    case "paper":
      if (computerChoice === "rock") {
        result.textContent = "You Win! Paper beats Rock";
        humanScore++;
        break;
      } else {
        result.textContent = "You lose! Scissors beats Paper.";
        computerScore++;
        break;
      }
    case "scissors":
      if (computerChoice === "rock") {
        result.textContent = "You lose! Rock beats Scissors.";
        computerScore++;
        break;
      } else {
        result.textContent = "You win! Scissors beats Paper.";
        humanScore++;
        break;
      }
  }

  users.textContent = `Your Score: ${humanScore}`;
  computers.textContent = `Computer's Score: ${computerScore}`;
  checkWinner();
}

button1.addEventListener("click", (event) => {
  playRound("rock", getComputerChoice());
});

button2.addEventListener("click", (event) => {
  playRound("paper", getComputerChoice());
});

button3.addEventListener("click", (event) => {
  playRound("scissors", getComputerChoice());
});

const playAgain = document.querySelector("#reset");
playAgain.addEventListener("click", (event) => {
  resetGame();
});
