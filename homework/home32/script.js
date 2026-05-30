console.log("Hello World!");

console.log(typeof Number("123"));

console.log(Boolean(0));

console.log(Boolean("0"));

//приоритетнее преобразование к числу в умножении
//в плюсе приоритет - строка

var i = 1;
var sum = 0;
while (i <= 10) {
    sum++;
    i++
}

console.log(sum);