/**
 * Worksheet 1, exercise 7
 */

var n = 0;

while (n <= 10) {
    console.log(n);
    n++;
}

let z;

do {
    z = Math.floor(Math.random() * 10);
    console.log(z);
} while (z <= 8);

let colors = ["ultramarine", "azure", "jade", "violet", "emerald"]

for (var i = 0; i < colors.length; i++) {
    console.log(colors[i]);
}