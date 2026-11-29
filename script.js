
function getComputerChoice() {
    let random = Math.random();
    let computerChoice = ""
    if (random <= 1/3) {
        computerChoice = "rock";
    } else if (random > 1/3 && random <= 2/3) {
        computerChoice = "scissors";
    } else {
        computerChoice = "paper";
    }
    return computerChoice;
}

function getHumanChoice() {
    let humanChoice = prompt("Choose your weapon warrior");
    return humanChoice;
}

console.log(getHumanChoice())