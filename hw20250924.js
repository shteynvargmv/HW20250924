//1. Запросите у пользователя его имя и выведите в ответ: «Привет, его имя!».
let username = prompt("Введите имя", "Username")
alert(`Привет, ${username}!`)

//2. Запросите у пользователя год его рождения, посчитайте, сколько ему лет
// и выведите результат. Текущий год укажите в коде как константу.
const CURRENT_YEAR = 2026;
let birthYear = prompt("Введите год вашего рождения", "2000");

if (birthYear === null || birthYear.trim() === "") {
    alert("Вы не ввели год рождения!");
} else {
    birthYear = Number(birthYear);
    if (isNaN(birthYear)) {
        alert("Введено не число!");
    } else if (birthYear <= 0) {
        alert("Год рождения должен быть положительным числом!");
    } else if (birthYear > CURRENT_YEAR) {
        alert("Год рождения не может быть больше текущего года!");
    } else {
        if (birthYear < CURRENT_YEAR - 130) {
            alert("Люди пока так долго не живут");
        }
        let age = CURRENT_YEAR - birthYear;
        alert(`Возраст: ${age}`);
    }
}

//3. Запросите у пользователя длину стороны квадрата и выведите периметр такого квадрата.
let a = prompt("Введите длину стороны квадрата", "3")

if (a === null || a.trim() === "") {
    alert("Вы не ввели длину стороны!");
} else {
    a = Number(a);
    if (isNaN(a)) {
        alert("Введено не число!");
    } else if (a <= 0) {
        alert("Длина стороны должна быть положительным числом!");
    } else if (a > 10000) {
        alert("Слишком большой квадрат!");
    } else {
        let p = a * 4;
        alert(`Периметр квадрата: ${p} см`);
    }
}

//4. Запросите у пользователя радиус окружности и выведите площадь такой окружности.
let r = prompt("Введите радиус окружности", "4");

if (r === null || r.trim() === "") {
    alert("Вы не ввели радиус!");
} else {
    r = Number(r);
    if (isNaN(r)) {
        alert("Введено не число!");
    } else if (r <= 0) {
        alert("Радиус должен быть положительным числом!");
    } else if (r > 10000) {
        alert("Слишком большой круг!");
    } else {
        let s = (Math.PI * Math.pow(r, 2)).toFixed(2)
        alert(`Площадь окружности: ${s}`);
    }
}

//5. Запросите у пользователя расстояние в км между двумя городами и за сколько часов он хочет
// добраться. Посчитайте скорость, с которой необходимо двигаться, чтобы успеть вовремя.
let s = prompt("Введите расстояние между городами (км)", "5");
let t = prompt("За сколько часов вы хотите добраться?", "5");

if (s === null || s.trim() === "" ||
    t === null || t.trim() === "") {
    alert("Вы не ввели все данные!");
} else {
    s = Number(s);
    t = Number(t);
    if (isNaN(s) || isNaN(t)) {
        alert("Введено не число!");
    } else if (s <= 0 || t <= 0) {
        alert("Расстояние и время должны быть положительными числами!");
    } else if (t < 0.1) {
        alert("Время слишком маленькое!");
    } else {
        let v = (s / t).toFixed(2);
        alert(`Нужно двигаться со скоростью ${v} км/ч`);
    }
}

//6. Реализуйте конвертор валют. Пользователь вводит доллары, программа переводит в евро.
// Курс валюты храните в константе.
const EXCHANGE_RATE = 0.93; // 1 USD = 0.93 EUR
let dollars = prompt("Введите сумму в долларах (USD)", "6");

if (dollars === null || dollars.trim() === "") {
    alert("Вы не ввели сумму!");
} else {
    dollars = Number(dollars);
    if (isNaN(dollars)) {
        alert("Введено не число!");
    } else if (dollars <= 0) {
        alert("Сумма должна быть положительной!");
    } else if (dollars > 1000000) {
        alert("Слишком большая сумма!");
    } else {
        let euros = (dollars * EXCHANGE_RATE).toFixed(2);
        alert(`€${euros}`);
    }
}

//7. Пользователь указывает объем флешки в Гб. Программа должна посчитать сколько файлов
// размером в 820 Мб помещается на флешку.
const FILE_SIZE_MB = 820;
let flashSizeGB = prompt("Введите объем флешки (Гб)", "7");

if (flashSizeGB === null || flashSizeGB.trim() === "") {
    alert("Вы не ввели объем флешки!");
} else {
    flashSizeGB = Number(flashSizeGB);
    if (isNaN(flashSizeGB)) {
        alert("Введено не число!");
    } else if (flashSizeGB <= 0) {
        alert("Объем флешки должен быть положительным числом!");
    } else {
        let flashSizeMB = flashSizeGB * 1024;
        let filesCount = Math.floor(flashSizeMB / FILE_SIZE_MB);
        if (filesCount === 0) {
            alert("Файл слишком большой!");
        } else {
            let message = `Количество файлов: ${filesCount}`;
            alert(message);
        }
    }
}

//8. Пользователь вводит сумму денег в кошельке и цену одной шоколадки.
// Программа выводит сколько шоколадок может купить пользователь и сколько сдачи у него останется.
let cache = prompt("Сколько у вас денег?", "8");
let price = prompt("Сколько стоит одна шоколадка?", "8");

if (cache === null || cache.trim() === "" ||
    price === null || price.trim() === "") {
    alert("Вы не ввели все данные!");
} else {
    cache = Number(cache);
    price = Number(price);

    if (isNaN(cache) || isNaN(price)) {
        alert("Введено не число!");
    } else if (cache <= 0 || price <= 0) {
        alert("Сумма и цена должны быть положительными числами!");
    } else {
        let chocolatesCount = 0
        if (price <= cache) {
            chocolatesCount = Math.floor(cache / price);
        }
        let change = (cache - (chocolatesCount * price)).toFixed(2);
        alert(`Количество шоколадок: ${chocolatesCount}\nСдача: ${change}`);
    }
}
//9. Запросите у пользователя трехзначное число и выведите его задом наперед. 
// Для решения задачи вам понадобится оператор % (остаток от деления).
let num9 = prompt("Введите целое трехзначное число", "987");

if (num9 === null || num9.trim() === "") {
    alert("Вы не ввели число!");
} else {
    num9 = num9.trim();
    if (!/^-?\d+$/.test(num9)) {
        alert("Введено не целое число!");
    } else {
        num9 = Number(num9);
        if (num9 < 100 || num9 > 999) {
            alert("Введено не трехзначное число!");
        } else {
            let reversed = 0
            while (num9 > 0) {
                let lastDigit = num9 % 10;
                reversed = reversed * 10 + lastDigit;
                num9 = Math.floor(num9 / 10);
            }
            alert(`Число задом наперед: ${reversed}`);
        }
    }
}

//10. Запросите у пользователя целое число и выведите в ответ, четное число или нет.
// В задании используйте логические операторы. В задании не надо использовать if или switch.
let num10 = prompt("Введите целое число", "10");

if (num10 === null || num10.trim() === "") {
    alert("Вы не ввели число!");
} else {
    num10 = num10.trim();
    if (!/^-?\d+$/.test(num10)) {
        alert("Введено не целое число!");
    } else {
        let number = parseInt(num10);
        alert((number % 2 === 0) ? "четное" : "нечетное");
    }
}