// console.log("JavaScript загрузился!");
//
function greetUser() {
    let name = prompt("Как вас зовут?", "Гость");

    if (name === null || name === "") {
        alert("Вы не ввели имя!");
    } else {
        alert("Привет, " + name);
    }
}

greetUser();


// let name = "Kate"
// let surname = "MFVDNL"
// console.log("Mew, ", name, surname)
