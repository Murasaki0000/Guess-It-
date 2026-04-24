var secretNumber = Math.floor(Math.random() * 100) + 1;
var tries = 0;
const maxTries = 5;

function Playertries() {
    const input = document.getElementById('PGuess');
    const mensagem = document.getElementById('hint');
    const triesDisplay = document.getElementById('tries');

    var PGuess = Number(input.value);
    tries++;

    if (PGuess === secretNumber) {
        mensagem.textContent = `Congratulations! You guessed it in ${tries} try(ies)!`;
    } 
    else if (tries >= maxTries) {
        mensagem.textContent = `Out of guesses! The number was ${secretNumber}.`;
    } 
    else {
        if (PGuess < secretNumber) {
            mensagem.textContent = "The number is higher!";
        } else {
            mensagem.textContent = "The number is lower!";
        }
    }

    triesDisplay.textContent = `Remaining tries: ${maxTries - tries}`;
}