/**
 * Worksheet 1, exercise 8
 */

function multiply (x, y) {
    var x;
    var y;

    var result = x * y;
    console.log(result);
}

multiply(5, 6);

function celsiusToFarenheit (C) {
    var C;

    var F = C * 1.8 + 32;
    console.log(C + "°C is " + F + "°F.");
}

celsiusToFarenheit(30);

const modulo = (x, y) => {return x % y}

console.log(modulo(4, 8));
console.log(modulo(10, 7));

