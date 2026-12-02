
function getComputerChoice() {
    let randomNumber = Math.random();

    if (randomNumber < 1 / 3) {
        return "rock";
    } else if (randomNumber < 2 / 3) {
        return "paper";
    } else {
        return "scissors";
    }
}

let humanScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll(".choice");
const roundResult = document.querySelector("#round-result");
const scoreDisplay = document.querySelector("#score");
const gameResult = document.querySelector("#game-result");

function playRound(playerSelection, computerSelection) {
    if (humanScore === 5 || computerScore === 5) {
        return;
    }

    let result = "";

    if (playerSelection === computerSelection) {
        result = "It's a tie!";
    } else if (
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === "scissors" && computerSelection === "paper")
    ) {
        humanScore++;
        result = `You win! ${playerSelection} beats ${computerSelection}.`;
    } else {
        computerScore++;
        result = `You lose! ${computerSelection} beats ${playerSelection}.`;
    }

    roundResult.textContent = result;

    scoreDisplay.textContent =
        `You: ${humanScore} | Computer: ${computerScore}`;

    if (humanScore === 5) {
        gameResult.textContent = "Congratulations! You won the game!";
        buttons.forEach(button => button.disabled = true);
    } else if (computerScore === 5) {
        gameResult.textContent = "Game over! The computer won!";
        buttons.forEach(button => button.disabled = true);
    }
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const playerSelection = button.dataset.choice;
        const computerSelection = getComputerChoice();

        playRound(playerSelection, computerSelection);
    });
});
