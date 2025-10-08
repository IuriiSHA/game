let titleProject = 'проект 6-го урока';
let screenPrice = 5000;
let partnerPercent = 0.1; // 10%
let screensValue;
let responsive;
let allServicePrices;
let fullPrice;
let servicePercentPrice;
let userInput;
let rollbackMessage;

// Проверка на число
function checkIsNumber(value0) {
    return !isNaN(parseFloat(value0)) && isFinite(value0);
}

//Функция для запроса данных у пользователя
function asking() {
    screensValue = prompt('Типы экранов?', 'шаблонные, с уникальным дизайном, с анимациями');
    userInput = prompt(`Базовая цена за экран сейчас ${screenPrice} руб. Изменить? (введите новую цену или оставьте пустым)`); 
    if (userInput && checkIsNumber(userInput)) {
        screenPrice = +userInput;
    }
    responsive = confirm('Нужен ли респонсивный сайт?');
}


// Функция для получения суммарной стоимости услуг (через цикл)

function getAllServicePrices() {
    let total = 0;
    for (let i = 1; i <= 2; i++) {
        let service = prompt(`Какой сервис №${i} нужен?`);
        let price;

        while (true) {
            price = prompt(`Сколько будет стоить "${service}"?`);

            if (price !== null && price.trim() !== '' && checkIsNumber(price)) { 
                price = +price;
                break; 
            }
            alert('Введите корректное число.');
        }

        total += price;
    }   
    return total;
}

// Функция для расчёта полной стоимости проекта

function getFullPrice() {
    return screenPrice + allServicePrices;
}

// Функция для расчёта прибыли после выплаты партнёру
function getServicePercentPrices() {
    return Math.ceil(fullPrice - fullPrice * partnerPercent);
}       

// Функция для расчёта скидки
function getRollbackMessage() {
    if (fullPrice > 50000) {
        return 'Даем скидку в 10%';
    } else if (fullPrice > 20000 && fullPrice <= 50000) {
        return 'Даем скидку в 5%';
    } else if (fullPrice > 0 && fullPrice <= 20000) {
        return 'Скидка не предусмотрена'; 
    } else if (fullPrice <= 0) {
        return 'Что-то пошло не так';
    }   
}

asking();
allServicePrices = getAllServicePrices();
fullPrice = getFullPrice();
servicePercentPrice = getServicePercentPrices();
rollbackMessage = getRollbackMessage();


console.log('Название проекта:', titleProject);
console.log('Типы экранов:', screensValue);
console.log('Цена одного экрана:', screenPrice);
console.log('Стоимость всех услуг:', allServicePrices);
console.log('Полная стоимость проекта:', fullPrice);
console.log('Сумма после выплаты партнеру:', servicePercentPrice);
console.log('Нужен ли респонсивный сайт:', responsive);
console.log('Информация по скидкам:', rollbackMessage);