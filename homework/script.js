// //1
// // const obj = {
// //     kolya:'1000',
// //     vasya:'500',
// //     petya:'200'
// // };
// //
// // for (let key in obj) {
// //     console.log("Зарплата", key, "=", obj[key]);
// // }
//
// //2
// // let obj = {
// //     name:['Вася', 'Петя', 'Коля'],
// //     age:[11, 30, 20],
// // };
// //
// // for (let key in obj) {
// //     for (let i = 0; i < obj[key].length; i++) {
// //         if (obj[key][i] === "Петя") {
// //             console.log(obj[key][i]);
// //         }
// //     }
// // }
//
// //3
// // let user = {};
// // user.name = "Вася";
// // user.surname = "Петров";
// // console.log(user);
// //
// // user.name = "Сергей";
// // console.log(user);
// //
// // delete user.name;
// // console.log(user);
//
// //4
// // let user = {
// //     name: "John",
// //     age: 30
// // };
// //
// // console.log("age" in user);
//
// //5
// // let arr = {
// //     ru:['голубой', 'красный', 'зеленый'],
// //     en:['blue', 'red', 'green'],
// // };
// //
// // for (let key in arr) {
// //     for (let i = 0; i < arr[key].length; i++) {
// //         if (arr[key][i] === "голубой")  {
// //             console.log(arr[key][i]);
// //         }
// //     }
// // }
//
// //8
// // let company = {
// //     dept: {
// //         boss: 'Olga',
// //         employees: 10
// //     }
// // };
// //
// // for (let key in company) {
// //     console.log(company[key]);
// // }
//
// //9
// // let data = {
// //     names: ['Anna','Boris','Cyril']
// // };
// // console.log(data.names[1]);
// //
// // //10
// // data.names[2] = 'Borya';
// // console.log(data.names[2]);
//
// //12
// // let obj = {
// //     a: [
// //         {
// //             b: 'hello'
// //         }
// //     ]
// // };
// //
// // for (let key in obj) {
// //     for (let i = 0; i < obj[key].length; i++) {
// //         for (let key1 in obj[key][i]) {
// //             console.log(obj[key][i][key1]);
// //         }
// //     }
// // }
//
// //14
// // const car = {
// //     make: "Toyota",
// //     model: "Coroll a",
// //     year: 2020,
// //     color: "blue"
// // };
// // console.log(Object.keys(car));
// // console.log(Object.keys(car).length);
//
// //16
// // const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
// // let obj = {};
// // for (let i = 0; i < fruits.length; i++) {
// //     if (fruits[i] in obj) {
// //         obj[fruits[i]]++;
// //     } else {
// //         obj[fruits[i]] = 1;
// //     }
// // }
// // console.log(obj);
//
// //22
// const store = {
//     fruits: { apple: 5, banana: 10 },
//     vegetables: { carrot: 7, tomato: 3 }
// };
//
// let count = 0;
// for (let key in store) {
//     count += Object.values((store[key])).length;
// }
// console.log(count);
//
// for (let key in store) {
//     for (let key1 in store[key]) {
//         store[key][key1]++;
//     }
// }
// console.log(store);
//
// let max = store.fruits.apple;
// for (let key in store) {
//     for (let key1 in store[key]) {
//         if (store[key][key1] > max) {
//             max = store[key][key1];
//         }
//     }
// }
// console.log(max);
//
// for (let key in store) {
//     for (let key1 in store[key]) {
//         console.log(store[key][key1] === "admin");
//     }
// }

console.log("    hello  ".split(" "));
console.log("    hello  ".trim()); //trim не мутирует - не изменяет исходную информацию

const arr = [1, 7, 3, 6, 10];
console.log(arr.toSorted());