// Завдання 1
console.log("Завдання 1");

const userAge = Number(prompt("Вкажіть ваш вік"));

checkAge(userAge);

function checkAge(age) {
  if (age < 18) {
    alert("Вам заборонено вхід!");
  } else if (age >= 18 && age < 65) {
    alert("Ласкаво просимо!");
  } else if (age >= 65) {
    alert("Будь ласка, будьте обережні!");
  };
};


// Завдання 2
console.log("Завдання 2");

const userNumber = Number(prompt("Вкажіть ваше число"));

numberInConsole(userNumber);

function numberInConsole(n) {
  for (let i = 2; i <= n; i += 1) {
    if (i % 2 === 0) {
      console.log(i);
    };
  };
};


// Завдання 3
console.log("Завдання 3");

const userNumber2 = Number(prompt("Вкажіть ваше число"));

factorialingNumber(userNumber2);

function factorialingNumber(n) {
  let result = 1;
  let num = 1;

  while (num <= n) {
    result *= num;
    num += 1;
  };

  console.log(result);
};


// Завдання 4
console.log("Завдання 4");

const num1 = Number(prompt("Вкажіть ваше перше число"));
const num2 = Number(prompt("Вкажіть ваше друге число"));
const operation = prompt("Вкажіть операцію(+ додавання, - віднімання, * множення, / ділення)");

operationBetweenNumbers(num1, num2, operation);

function operationBetweenNumbers(a, b, operation) {
  let result;
  switch (operation) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      result = a / b;
      break;
  };
  alert(`Результат: ${result}`);
};


// Завдання 5
console.log("Завдання 5");

const randomNumber = Math.floor(Math.random() * 100) + 1;

let userNum;

guessNumber(randomNumber);

function guessNumber(rand) {
  do {
    userNum = Number(prompt("Вкажіть ваше число"));
    
    if (userNum < rand) {
      alert("Загадане число більше");
    } else if (userNum > rand) {
      alert("Загадане число менше");
    } else if (userNum === rand) {
      alert("Вітаємо! Ви вгадали число!");
    }
  } while (userNum !== rand);
}
