/*
 * CONSTANST AND VARIABLES
 */

/**
 * If you change this constant select a value from 1 to 10, related to the max amount of trys you have to guess before you lose
 * TODO: This constant could be restringed more by adding conditional logic
 * or even better, make the user directly choose by interacting with the game
 * while still checking for correct inputs
 */
const MAX_TRYS = 8;
/*
 * Select between "easy" "medium" "hard", its related to the answer and input lentgh, check levelMapping
 * TODO: This constant could be restringed more by adding conditional logic
 * or even better, make the user directly choose by interacting with the game
 * while still checking for correct inputs.
 * Maybe this constant should be the one that determined how many tries the user will get
 */
const GAME_LEVEL = "easy";

let turnCounter = document.getElementById("turn-counter");
let submitInputButton = document.getElementById("submit-input");
let cleanInputButton = document.getElementById("clean-input");
let hintsList = document.getElementById("hints-list");
let inputHistory = document.getElementById("inputs-list");
let answerList = document.getElementById("answer");
let answerSection = document.getElementById("answer-wrapper");
let inputsHistoryLi = document.createElement("li");
let colorsButtons = [
  ...document.getElementsByClassName("peg peg--interactive"),
];
let resultText = document.getElementById("result-text");

const levelMapping = {
  easy: 4,
  medium: 6,
  hard: 8,
};

/*
 * You can add more colors if wanted, its recommended if you increase game level,
 * remember to add them as a class in css and as a button in HTML.
 * This shouldn't be modificable by the end user
 */
const numberToColorMapping = {
  0: "purple",
  1: "blue",
  2: "green",
  3: "yellow",
  4: "orange",
  5: "red",
};

let totalColors = Object.keys(numberToColorMapping).length; //Total colors in game
let trys = MAX_TRYS; //Number of trys allowed
let answerElements = levelMapping[GAME_LEVEL]; //Input and answer length
let turn = 0;
let lastHint;
let answerArray = [];
let userInputArray = [];
let hintsArray = [];

const boardSize = trys * 50;
for (let i = 0; i < answerElements; i++) {
  answerArray.push(
    numberToColorMapping[Math.floor(Math.random() * totalColors)]
  );
}

answerArray.forEach((item) => {
  let answerDiv = document.createElement("div");
  answerDiv.innerHTML += `<div class="peg" data-color="${item}"></div>`;
  answerList.appendChild(answerDiv);
});

document.documentElement.style.setProperty("--trys", `${boardSize}px`);
submitInputButton.disabled = true;
turnCounter.innerHTML = `<p>Turn: ${turn + 1}</p>`;

/*
 * EVENT LISTENERS
 */
//Reset
const resetButton = document.getElementById("reset-game");
resetButton.addEventListener("click", () => {
  restartGame();
});

//Submit input
submitInputButton.addEventListener("click", () => {
  inputsHistoryLi = document.createElement("li");
  turn++;

  isWinner = checkWin(answerArray, userInputArray, turn);
  const li = document.createElement("li");
  lastHint = verify(answerArray, userInputArray, turn);

  if (lastHint) {
    lastHint.forEach((hint) => {
      li.innerHTML += `<div class="peg" data-color="${hint}"></div>`;
    });
    hintsList.appendChild(li);
  }
  if (turn < trys && !isWinner) {
    turnCounter.innerHTML = `<p>Turn: ${turn + 1}</p>`;
    userInputArray.splice(0, userInputArray.length);
    submitInputButton.disabled = true;
    colorsButtons.forEach((button) => {
      button.disabled = false;
    });
  } else if (turn >= trys) {
    colorsButtons.forEach((button) => {
      button.disabled = true;
    });
    submitInputButton.disabled = true;
    cleanInputButton.disabled = true;
    answerSection.classList.remove("hidden");
    resultText.innerText = "You Lost! Try again";
  } else if (isWinner) {
    colorsButtons.forEach((button) => {
      button.disabled = true;
    });

    submitInputButton.disabled = true;
    cleanInputButton.disabled = true;
    answerSection.classList.remove("hidden");
    resultText.innerText = "You Won! Great Job!";
  } else {
    colorsButtons.forEach((button) => {
      button.disabled = true;
    });
    answerSection.classList.remove("hidden");
  }
});

//Clean input
cleanInputButton.addEventListener("click", () => {
  userInputArray.length = 0;
  inputsHistoryLi.innerHTML = "";
  submitInputButton.disabled = true;
  colorsButtons.forEach((color) => {
    color.disabled = false;
  });
});

//Add event listeners to all color buttons. This makes the game playable
colorsButtons.map((color) => {
  color.addEventListener("click", () => {
    userInputArray.push(color.dataset.color);

    inputHistory.appendChild(inputsHistoryLi);

    inputsHistoryLi.innerHTML += `<div class="peg" data-color="${color.dataset.color}"></div>`;

    if (userInputArray.length === answerElements) {
      submitInputButton.disabled = false;
      colorsButtons.forEach((colorButton) => {
        colorButton.disabled = true;
      });
    }
  });
});

/*
 * HELPERS AND LOGIC FUNCTIONS
 */
// Returns an array with indexes where color and input position match the answer
const verifyBlacks = (answer, userInput) => {
  const blackPositions = [];
  for (let i = 0; i < userInput.length; i++) {
    if (answer[i] === userInput[i]) {
      blackPositions.push(i);
    }
  }
  return blackPositions;
};

//Returns an array with indexes where color is in the answer but don't match its position
const verifyWhites = (answer, userInput, blacks) => {
  const whitePositions = [];
  for (let i = 0; i < userInput.length; i++) {
    for (let j = 0; j < answer.length; j++) {
      if (i !== j && userInput[i] === answer[j]) {
        if (
          !blacks.includes(j) &&
          !blacks.includes(i) &&
          !whitePositions.includes(j) &&
          !whitePositions.includes(i)
        ) {
          whitePositions.push(j);
        }
      }
    }
  }
  return whitePositions;
};

// Generates a hint array ("black" o "white") according to input(play)-answer difference
const verify = (answer, userInput) => {
  const blacks = verifyBlacks(answer, userInput);
  const whites = verifyWhites(answer, userInput, blacks);
  const hints = [];
  for (element of blacks) {
    hints.push("black");
  }
  for (element of whites) {
    hints.push("white");
  }
  return hints;
};

// Checks if the current play matches the full answer and if the match has been won
const checkWin = (answer, userInput, turn) => {
  isMatch = false;
  if (turn < trys) {
    if (answer.toString() === userInput.toString()) {
      isMatch = true;
    }
  }
  verify(answer, userInput);
  return isMatch;
};

// Restars game states: cleans arrays, interface and generates a new random answer
const restartGame = () => {
  answerArray.length = 0;
  userInputArray.length = 0;
  hintsArray.length = 0;

  trys = MAX_TRYS;
  turn = 0;

  hintsList.innerHTML = "";
  inputHistory.innerHTML = "";
  inputsHistoryLi.innerHTML = "";
  turnCounter.innerHTML = `<p>Turn: ${turn + 1}</p>`;
  answerList.innerHTML = "";

  submitInputButton.disabled = true;
  cleanInputButton.disabled = false;
  colorsButtons.forEach((button) => {
    button.disabled = false;
  });

  answerSection.classList.add("hidden");

  for (let i = 0; i < answerElements; i++) {
    answerArray.push(
      numberToColorMapping[Math.floor(Math.random() * totalColors)]
    );
  }

  answerArray.forEach((item) => {
    const answerDiv = document.createElement("div");
    answerDiv.innerHTML += `<div class="peg" data-color="${item}"></div>`;
    answerList.appendChild(answerDiv);
  });
};
