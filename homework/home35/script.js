// let obj = {kolya:'1000',vasya:'500',petya:'200'};
// // console.log(obj.petya);
// console.log("Зарплата petya = " + obj.petya);

// let obj = {
//     name:['Вася', 'Петя', 'Коля'],
//     age:[11, 30, 20],
// };
// console.log(obj.name[1]);

// let user = {};
// user.name = "Вася";
// user.surname = "Петров";
// console.log(user);
// user.name = "Сергей";
// delete user.name;
// console.log(user);

// let user = {
//     name: "John",
//     age: 30
// };
// console.log(user.age)

// let arr = {
//     ru:['голубой', 'красный', 'зеленый'],
//     en:['blue', 'red', 'green'],
// };
// console.log(arr.ru[0]);

/*
let user = {name: 'Ivan', age: 25};
user.age = 26;
user.salary = 500;
console.log(user);
delete user.age;
console.log("age" in user); */

// let company = {
//     dept: {boss: 'Olga', employees: 10}
// };
// console.log(company.dept.boss);

// let data = { names: ['Anna','Boris','Cyril'] };
// console.log(data.names[1]);
// data.names[1] = "Borya";
// console.log(data);

// let settings = { theme: 'light' };
// if (settings.theme === 'light') {
//     settings.theme = 'dark';
// }
// console.log(settings);

// let obj = {
//     a: [
//         {b: 'hello'}
//     ]
// };
// console.log(obj.a[0].b);

// const person = {
//     name: "John",
//     age: 30,
//     city: "New York"
// };
//
// for (let key in person) {
//     console.log(key);
//     console.log(person[key]);
//     // console.log(person.key); //НЕПРАВИЛЬНО
// }

// const car = {
//     make: "Toyota",
//     model: "Corolla",
//     year: 2020,
//     color: "blue"
// };
//
// let i = 0;
// for (let key in car) {
//     i++;
// }
// console.log(i);

const students = [
    { name: "Alice", age: 17 },
    { name: "Bob", age: 19 },
    { name: "Charlie", age: 16 },
    { name: "Dave", age: 20 }
];

for (let i = 0; i < students.length; i++) {
    if (students[i].age > 18) {
        console.log(students[i].name);
    }
}

// const arr = [2, 4, 6]; //arr.length = 3
// //i = 0
// //i = 1
// //i = 2
// let max = arr[0]; //2
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > max) {
//         max = arr[i];
//     }
// }
// console.log(max);