const input = document.querySelector("input");
const button = document.querySelector("button");
const resultText = document.querySelector(".result-text");
const chancesText = document.querySelector(".chances");

let randomNumber = Math.floor(Math.random() * 100) + 1;
let chances = 10;

button.addEventListener("click", () => {
    // Se o botão for "Replay", recarrega a página
    if (button.innerText === "Replay") {
        window.location.reload();
        return;
    }

    let userValue = parseInt(input.value);

    if (userValue < 1 || userValue > 100 || isNaN(userValue)) {
        resultText.innerText = "Your number is invalid";
        return;
    }

    chances--;

    if (userValue === randomNumber) {
        resultText.innerText = "Congratulations! You won!";
        button.innerText = "Replay";
    } else if (userValue > randomNumber) {
        resultText.innerText = "Your number is high";
        chancesText.innerText = chances;
    } else {
        resultText.innerText = "Your number is low";
        chancesText.innerText = chances;
    }

    if (chances === 0 && userValue !== randomNumber) {
        resultText.innerText = "You lose the game! The number was " + randomNumber;
        button.innerText = "Replay";
    }
});