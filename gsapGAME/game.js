const gameBotFunction = function () {
  const mysteryNumber = randomGenerate(1, 100);
  let tries = 5;

  function randomGenerate(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function isNumber(value) {
    return !isNaN(value) && value.trim() !== '';
  }

  function getResult() {
    let answer = prompt('Угадайте число от 1 до 100');

    if (answer === null) {
      alert('Вы завершили игру.');
      return;
    }

    answer = answer.trim();
    while (!isNumber(answer)) {
      answer = prompt('Введите корректное число от 1 до 100');
      if (answer === null) {
        alert('Вы завершили игру.');
        return;
      }
      answer = answer.trim();
    }

    const answerNum = Number(answer);

    if (answerNum < mysteryNumber) {
      alert(`Загаданное число больше! Осталось попыток: ${tries - 1}`);
    } else if (answerNum > mysteryNumber) {
      alert(`Загаданное число меньше! Осталось попыток: ${tries - 1}`);
    } else {
      const playAgain = confirm('Вы угадали! Хотите сыграть снова?');
      if (playAgain) {
        gameBotFunction();
      } else {
        alert('Спасибо за игру!');
        return;
      }
    }

    tries--;

    if (tries > 0) {
      getResult();
    } else {
      const restart = confirm('Попытки закончились. Хотите попробовать снова?');
      if (restart) {
        gameBotFunction();
      } else {
        alert('Вы завершили игру.');
        return;
      }
    }
  }

  getResult();
};

gameBotFunction(); // Запускаем игру