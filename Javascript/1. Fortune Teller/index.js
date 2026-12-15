const fortune1 = "You will have a wonderful day!";
const fortune2 = "Great opportunities are coming your way.";
const fortune3 = "Believe in yourself and success will follow.";
const fortune4 = "An unexpected surprise is waiting for you.";
const fortune5 = "Your hard work will soon pay off.";

const randomNumber = Math.floor(Math.random() * 5) + 1;

let selectedFortune;

if (randomNumber === 1) {
  selectedFortune = fortune1;
} else if (randomNumber === 2) {
  selectedFortune = fortune2;
} else if (randomNumber === 3) {
  selectedFortune = fortune3;
} else if (randomNumber === 4) {
  selectedFortune = fortune4;
} else {
  selectedFortune = fortune5;
}

console.log(selectedFortune);
