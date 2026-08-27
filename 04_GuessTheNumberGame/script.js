let randomNumber = Math.round(Math.random() * 100 + 1);

const userInput = document.getElementById("guessField");
const submit = document.getElementById("guessSubmit");
const prevGuesses = document.getElementById("prevGuesses");
const guessRem = document.getElementById("guessRem");
const lowOrHi = document.getElementById("lowOrHi");
const result = document.querySelector(".result");

let playGame = true;
let prevGuess = [];
let numberGuesses = 1;
let p = document.createElement("p");

if (playGame) {
  submit.addEventListener("click", function (event) {
    event.preventDefault();
    const guess = parseInt(userInput.value);
    console.log(guess);
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert("Please enter a valid number");
  } else if (guess < 1) {
    alert("Please enter a number more than 1");
  } else if (guess > 100) {
    alert("Please enter a  number less than 100");
  } else {
    prevGuess.push(guess);
    if (numberGuesses === 11) {
      displayGuess(guess);
      displayMessage(`Game Over. Random number was ${randomNumber}`);
      endGame();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}

function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage(`You guessed it right`);
    endGame();
  } else if (guess < randomNumber) {
    displayMessage(`Your Number is Low`);
  } else if (guess > randomNumber) {
    displayMessage(`Your Number is High`);
  }
}

function displayGuess(guess) {
  userInput.value = "";
  prevGuesses.innerHTML += `${guess}, `;
  numberGuesses++;
  guessRem.innerHTML = `${11 - numberGuesses}`;
}

function displayMessage(message) {
  lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

function endGame() {
  userInput.value = "";
  userInput.setAttribute("disabled", "");
  p.classList.add("button");
  p.innerHTML = `<h2 id="newGame">Start new Game</h2>`;
  result.appendChild(p);
  playGame = false;
  newGame();
}

function newGame() {
  const newGameButton = document.querySelector("#newGame");
  newGameButton.addEventListener("click", function (e) {
    randomNumber = parseInt(Math.random() * 100 + 1);
    prevGuess = [];
    numberGuesses = 1;
    prevGuesses.innerHTML = "";
    guessRem.innerHTML = `${11 - numberGuesses} `;
    userInput.removeAttribute("disabled");
    result.removeChild(p);
    playGame = true;
  });
}
