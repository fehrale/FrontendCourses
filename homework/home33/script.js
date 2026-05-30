// -----------Задача 1------------
// let a = 2;
//
// if (a > 0 && a < 5) {
//     console.log("Верно");
// } else {
//     console.log("Неверно");
// }
// -------------------------------

// -----------Задача 2------------
// alert(null || 2 || undefined);
// alert( 1 && null && 2 );
// --------------------------------


// -----------Задача 3------------
// let password = prompt("Введите пароль: ");
//
// // Способ 1: преобразовать строку в число
// if (Number(password) === 9583 || Number(password) === 1747) {
//     alert("Доступны модули баз");
// } else {
//     alert("Ничего не доступно");
// }
// ------------------------------------

// let a = prompt("Number");
//
// switch (a) {
//     case "1": alert("Monday");
//     break;
//     case "2": alert("Tuesday");
//     break;
//     case "3": alert("Wednesday");
//     break;
//     case "4": alert("Thursday");
//     break;
//     case "5": alert("Friday");
//     break;
//     case "6": alert("Sunday");
//     break;
//     case "7": alert("Saturday");
//     break;
//     default: alert("Такого дня нет");
// }
// ------------------------------------

// let old = prompt("Введите свой возраст: ")
// if (old < 18) {
//     alert("Доступ запрещен")
// } else if (old > 18 && old < 60) {
//     alert("Добро пожаловать")
// } else if (old > 60) {
//     alert("Рекомендуется отдых")
// }

let i = 1;
while (i <= 100) {
    console.log(i)
    i++;
}