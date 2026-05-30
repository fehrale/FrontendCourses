//сумма чисел от 1 до 100
// let sum = 0;
// for (let i = 1; i <= 100; i++) {
//     if (i % 2 === 0) {
//         sum += i;
//     }
// }
// console.log(sum);


//пустой массив заполнить 10 случайными числами от 1 до 100

// let randomNum = Math.round(Math.random()); //дробное число не вкл 0 и 1 но теперь еще и округленное по правилам математики
// console.log(randomNum);

// const min = 1;
// const max = 100;
// let randomNum = Math.round(Math.random() * (max - min) + min);
// console.log(randomNum);
// const arr = [];
// for (let i = 0; i < 10; i++) {
//     arr.push(Math.round(Math.random() * (max - min) + min));
// }
// console.log(arr);

//уменьшить числа в массиве на 10
// const arr = [3, 50, 33, 70];
// for (let i = 0; i < arr.length; i++) {
//     arr[i] -= 10;
// }
// console.log(arr);


//вывести только те значения, что начинаются с чисел

// const arr = ["1cat", "test3", "45mew", "10"];
// for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr[i].length; j++) {
//         if (Number(arr[i][0]) >= 1 && Number(arr[i][0]) <= 9) {
//             console.log(arr[i]);
//             break;
//         }
//     }
// }

//есть методы startsWith endsWith include

const user = {
    children: 1,
    name: "John",
    age: 20
}
console.log(user);

user.pet = "cat";
console.log(user);

delete user.children;
console.log(user);

const keyUser = Object.keys(user);
console.log(keyUser);

const valuesUser = Object.values(user);
console.log(valuesUser);