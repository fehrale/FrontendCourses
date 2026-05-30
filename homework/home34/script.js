// let name = prompt("What is your name?");
// let surname = prompt("What is your surname?");
// alert('Привет, ' + name + " " + surname);

// let world = "word";
// let alpha = "r";
// console.log(world.indexOf(alpha));

// Дана строка 'aaa bbb ccc'. Вырежите из нее слово 'bbb' тремя разными способами
// (через substr, substring, slice).

// let str = 'aaa bbb ccc';
// let newStr = str.substr(0, 4) + str.substr(8, str.length - 1);
// console.log(newStr);

// let str = 'aaa bbb ccc';
// let newStr = str.substring(0, 4) + str.substring(8, str.length);
// console.log(newStr);

// let str = 'aaa bbb ccc';
// let newStr = str.slice(0, 4) + str.slice(8, str.length - 1);
// console.log(newStr);

// let str = "FRONTEND";
// console.log(str.toLowerCase());

// Дана строка "Я изучаю JavaScript". Задача: проверить, содержит ли она слово
// "JavaScript".
// let str = "Я изучаю JavaScript";
// console.log(str.includes("JavaScript"));

// Дана строка "Code". Задача: получить первый символ с помощью charAt.
// let str = "Code";
// console.log(str.charAt(0));
// console.log(str.at(-1));

// 26 Дана строка " React ". Задача: убрать пробелы по краям.
// let str = " React ";
// console.log(str.trim());

// 27 Дана строка "Я учу JS". Задача: заменить "JS" на "JavaScript".
// let str = "Я учу JS";
// let newStr = str.replace("JS", "JavaScript");
// console.log(newStr);

//32 Дана строка "TypeScript". Задача: найти позицию буквы "S".
// let str = "TypeScript";
// console.log(str.indexOf("S"));

// 33 Дана строка "aLeXaNdEr". Задача: сделать первую букву заглавной, остальные —
// строчными. Пример результата: "Alexander".
let str = "aLeXaNdEr";
let newStr = str[0].toUpperCase() + str.toLowerCase().slice(1, str.length);
console.log(newStr);