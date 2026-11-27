let humanScore = 0;
let computerScore = 0;

const resultsDiv = document.querySelector("#results");
const scoreDiv = document.querySelector("#score");
const buttons = document.querySelectorAll(".my-btn");

const names = { 1: "Rock", 2: "Paper", 3: "Scissors" };

function getComputerChoice() {
  return Math.floor(Math.random() * 3) + 1;
}

function playRound(humanChoice) {

  const computerChoice = getComputerChoice();

  if (humanChoice === computerChoice) {
    resultsDiv.textContent = `تعادل! كلاكما اختار ${names[humanChoice]}`;
  } else if (
    (humanChoice === 1 && computerChoice === 3) ||
    (humanChoice === 2 && computerChoice === 1) ||
    (humanChoice === 3 && computerChoice === 2)    
  ) {
    humanScore++;
    resultsDiv.textContent = `فزت بالجولة! ${names[humanChoice]} يهزم ${names[computerChoice]}`;
  } else {
    computerScore++;
    resultsDiv.textContent = `خسرت الجولة! ${names[computerChoice]} يهزم ${names[humanChoice]}`;
  }

  scoreDiv.textContent = `You: ${humanScore} | Computer: ${computerScore}`;

}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(Number(button.id));
  });
});