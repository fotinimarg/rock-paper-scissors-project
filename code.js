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

function getHumanChoice() {
  let choice = prompt("rock, paper, scissors: ", "");

  return choice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let humanChoice = "";
  let computerChoice = "";

  function playRound(humanChoice, computerChoice) {
    let lowerHumanChoice = humanChoice.toLowerCase();

    if (lowerHumanChoice === computerChoice) {
      console.log("It's a tie!");
      return;
    }

    switch (lowerHumanChoice) {
      case "rock":
        if (computerChoice === "paper") {
          console.log("You lose! Paper beats Rock.");
          computerScore++;
          return;
        } else {
          console.log("You win! Rock beats Scissors.");
          humanScore++;
          return;
        }
      case "paper":
        if (computerChoice === "rock") {
          console.log("You Win! Paper beats Rock");
          humanScore++;
          return;
        } else {
          console.log("You lose! Scissors beats Paper.");
          computerScore++;
          return;
        }
      case "scissors":
        if (computerChoice === "rock") {
          console.log("You lose! Rock beats Scissors.");
          computerScore++;
          return;
        } else {
          console.log("You win! Scissors beats Paper.");
          humanScore++;
          return;
        }
    }
  }

  for (i = 0; i < 5; i++) {
    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();

    // console.log(computerChoice);

    playRound(humanChoice, computerChoice);
  }

  console.log(`Your score: ${humanScore}`);
}

playGame();
