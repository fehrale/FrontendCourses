const str = "Lorem Ipsum Lorem Ipsum elit";

//регулярные выражения
const find = new RegExp("elit");

const res = str.search(find);
//возвращает индекс, на котором находит искомое слово
console.log(res);

//возвращает массив с информацией о вхождении искомого слова
console.log(str.match(find));

//флаг g - глобальный поиск вхождений

const str1 = "Hello my world my";
const res1 = str1.replace(/my/g, "your");
const res2 = str1.replace(/my/i, "your");
const res3 = str1.replace(/my/gi, "your");
console.log(res1);
console.log(res2);
console.log(res3);