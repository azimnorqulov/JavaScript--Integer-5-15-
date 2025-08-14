//integer - 5//

let a_number = Number(prompt("A kordinatadagi son kiriting: "));
let b_number = Number(prompt("B kordinatadagi son kiriting: "));


let count = Math.floor(a_number/b_number);
let remainder = a_number - count * b_number;

document.writeln("Necha marta joylashtirish mumkinligi: " + count + "<br>");
document.writeln(" B kesmani joylashmagan qismi" + remainder);


//integer - 6//

let two_digit = Number(prompt("2 xonali son kiriting: "));

let tens = Math.floor(two_digit / 10);
let ones = Math.floor(two_digit % 10);

document.writeln("O'nliklar xonasidagi son: " + tens);
document.writeln("Birliklar xonasidagi son: " + ones);


//integer - 7//

let addNumbers = Number(prompt("2 xonali son kiriting: (a+b)"));

let value1 = Math.floor(addNumbers / 10);
let value2 = Math.floor(addNumbers % 10);

let addValues = (value1 + value2);

document.writeln("Ikkita raqamni yig'indisi: " + addValues);


//integer - 8//

let changePosition = Number(prompt("2 xonali son kiriting: "));

let firstNumber = Math.floor(changePosition / 10);
let secondNumber = Math.floor(changePosition % 10);

document.writeln("O'rni almashgan holat: " + secondNumber + firstNumber);


//integer - 9//

let three_digit = Number(prompt("3 xonali son kiriting: "));

let hundreds = Math.floor(three_digit / 100) % 10;

document.writeln("Yuzlar xonasidagi son: " + hundreds);


//integer - 10//

let three_digit1 = Number(prompt("3 xonali son kiriting: "));

let ones1 = (three_digit1 % 10);
let tens1 = Math.floor(three_digit1 / 10) % 10;

document.writeln("Birliklar xonasidagi raqam: " + ones1 + "<br>");
document.writeln("O'nliklar xonasidagi raqam: " + tens1);

//integer - 11//

let three_digit2 = Number(prompt("3 xonali son berilgan: "));

let ones2 = three_digit2 % 10;
let tens2 = Math.floor(three_digit2 / 10) % 10;
let hundreds2 = Math.floor(three_digit2 / 100) % 10;

let value_all = (ones2 + tens2 + hundreds2);

document.writeln("Birliklar, o'nliklar va yuzliklar xonasini qo'shilgandagi holati: " + value_all);


//integer - 12//

let three_digit3 = Number(prompt("3 xonali son kiriting:"));

let ones3 = three_digit3 % 10;
let tens3 = Math.floor(three_digit3 / 10) % 10;
let hundreds3 = Math.floor(three_digit3 / 100) % 10;


let reverseNumber = ones3 * 100 + tens3 * 10 + hundreds3;
document.writeln("Teskari son: " + reverseNumber);


//integer - 13//


let three_digit4 = Number(prompt("3 xonali son kiriting va birinchi raqamini ohirigi o'tqiziladi: "));

let hundreds4 = Math.floor(three_digit4 / 100);

let middleNumbers = three_digit4 % 100;

let changeFirst = hundreds4 + middleNumbers * 10;

document.writeln(changeFirst);

//integer - 14//

let three_digit5 = Number(prompt("3 xonali son kiriting va ohirigi raqamini birinchiga o'tqiziladi: "));

let hundreds5 = Math.floor(three_digit5 / 10);

let middleNumbers2 = three_digit5 % 10;

let changeLast = middleNumbers2 * 100 + hundreds5;

document.writeln("Ohirgi raqami birinchiga o'tgan holati: " + changeLast);


//integer - 15//

let three_digit6 = Number(prompt("3 xonali son kiriting: "));

let tens4 = Math.floor(three_digit6 / 10) % 10;
let hundreds6 = Math.floor(three_digit6 / 100) % 10;
let ones4 = Math.floor(three_digit6 % 10);

let changeTensHundrerds = tens4 * 100 + hundreds6 * 10 + ones4;

document.writeln(changeTensHundrerds);