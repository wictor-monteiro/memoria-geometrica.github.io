const moves = document.getElementById("moves-count");
const timeValue = document.getElementById("time");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const gameContainer = document.querySelector(".game-container");
const result = document.getElementById("result");
const controls = document.querySelector(".controls-container");

let cards;
let interval;
let firstCard = false;
let secondCard = false;

const items = [
  {
    name: "equilatero",
    image: "equilatero.png"
  },
  {
    name: "isosceles",
    image: "isosceles.png"
  },
  {
    name: "escaleno",
    image: "escaleno.png"
  },
  {
    name: "retangulo",
    image: "retangulo.png"
  },
  {
    name: "obtusangulo",
    image: "obsutangulo.png"
  },
  {
    name: "soma",
    image: "soma.png"
  },
  {
    name: "acutangulo",
    image: "acutangulo.png"
  },
   {
    name: "acutangulo",
    image: "acutangulo.png"
  }
];

let seconds = 0,
  minutes = 0;
let movesCount = 0,
  winCount = 0;

const timeGenerator = () => {
  seconds++;
  if (seconds >= 60) {
    minutes++;
    seconds = 0;
  }

  timeValue.innerHTML = `TEMPO: ${
    minutes < 10 ? "0" + minutes : minutes
  }:${seconds < 10 ? "0" + seconds : seconds}`;
};

const movesCounter = () => {
  movesCount++;
  moves.innerHTML = `MOVIMENTOS: ${movesCount}`;
};

const generateRandom = (size = 4) => {
  let tempArray = [...items];
  let cardValues = [];
  size = (size * size) / 2;

  for (let i = 0; i < size; i++) {
    const randomIndex = Math.floor(Math.random() * tempArray.length);
    cardValues.push(tempArray[randomIndex]);
    tempArray.splice(randomIndex, 1);
  }
  return cardValues;
};

const matrixGenerator = (cardValues, size = 4) => {
  gameContainer.innerHTML = "";
  cardValues = [...cardValues, ...cardValues];
  cardValues.sort(() => Math.random() - 0.5);

  for (let i = 0; i < size * size; i++) {
    gameContainer.innerHTML += `
      <div class="card-container" data-card-value="${cardValues[i].name}">
        <div class="card-before">?</div>
        <div class="card-after">
          <img src="${cardValues[i].image}" class="image"/>
        </div>
      </div>
    `;
  }

  gameContainer.style.gridTemplateColumns = `repeat(${size},1fr)`;

  cards = document.querySelectorAll(".card-container");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      if (!card.classList.contains("matched") &&
          !card.classList.contains("flipped")) {

        card.classList.add("flipped");

        if (!firstCard) {
          firstCard = card;
          firstCardValue = card.dataset.cardValue;
        } else {
          movesCounter();
          secondCard = card;

          if (firstCard.dataset.cardValue === secondCard.dataset.cardValue) {
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");

            firstCard = false;
            winCount++;

            if (winCount === cardValues.length / 2) {
              result.innerHTML = `
                <h2>VOCÊ VENCEU!</h2>
                <h4>Movimentos: ${movesCount}</h4>
              `;
              stopGame();
            }

          } else {
            let tempFirst = firstCard;
            let tempSecond = secondCard;

            firstCard = false;
            secondCard = false;

            setTimeout(() => {
              tempFirst.classList.remove("flipped");
              tempSecond.classList.remove("flipped");
            }, 900);
          }
        }
      }
    });
  });
};

startButton.addEventListener("click", () => {
  movesCount = 0;
  seconds = 0;
  minutes = 0;

  controls.classList.add("hide");
  stopButton.classList.remove("hide");
  startButton.classList.add("hide");

  interval = setInterval(timeGenerator, 1000);

  moves.innerHTML = `MOVIMENTOS: 0`;

  initializer();
});

const stopGame = () => {
  controls.classList.remove("hide");
  stopButton.classList.add("hide");
  startButton.classList.remove("hide");
  clearInterval(interval);
};

stopButton.addEventListener("click", stopGame);

const initializer = () => {
  result.innerText = "";
  winCount = 0;

  let cardValues = generateRandom();
  matrixGenerator(cardValues);
};
