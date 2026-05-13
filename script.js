function getComputerChoice() {
  return Math.floor(Math.random() * 3);
}

function getHumanChoice() {
  return prompt();
}

let computerScore = 0;
let humanScore = 0;
let computerNumberStr = "";
function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  switch (computerChoice) {
    case 0:
      computerNumberStr = "batu";
      break;
    case 1:
      computerNumberStr = "kertas";
      break;
    case 2:
      computerNumberStr = "gunting";
      break;
  }

  if (computerNumberStr === humanChoice) {
    alert(`Hasil pertandingan :Draw
        Dengan Lu ${humanChoice},
        dan computer ${computerNumberStr}`);
  } else if (computerNumberStr === "batu" && humanChoice === "kertas") {
    alert(`Hasil pertandingan :lu menang
  Dengan Lu ${humanChoice},
  dan computer ${computerNumberStr}`);
    humanScore += 1;
  } else if (computerNumberStr === "kertas" && humanChoice === "gunting") {
    alert(`Hasil pertandingan :lu menang
  Dengan Lu ${humanChoice},
  dan computer ${computerNumberStr}`);
    humanScore += 1;
  } else if (computerNumberStr === "gunting" && humanChoice === "batu") {
    alert(`Hasil pertandingan :lu menang
  Dengan Lu ${humanChoice},
  dan computer ${computerNumberStr}`);
    humanScore += 1;
  } else {
    alert(`Hasil pertandingan :lu kalah
  Dengan Lu ${humanChoice},
  dan computer ${computerNumberStr}`);
    computerScore += 1;
  }
}
playGame();
function playGame() {
  const gameRound = 5;
  for (let index = 0; index < gameRound; index++) {
    let humanSelection = getHumanChoice();
    let computeSelection = getComputerChoice();
    playRound(humanSelection, computeSelection);
  }
  alert(`ScoreMu :${humanScore} dan ScoreComputer:${computerScore}`);
}
