/**
 * Worksheet 1, exercise 6
 */

let x = Math.random() * 1;

if (x > 0.5) {
    console.log("Greater than 0.5");
} else if (x > 0.25) {
    console.log("Greater than 0.25");
} else {
    console.log("Greater than, smaller than or equal to 0.25");
}

let y = Math.floor(Math.random() * 5);

switch (y) {
    case 1 :
         console.log("The value is exactly 1.")
    break;
    case 3 :
        console.log("The value is exactly 3.")
    break;
    default:
        console.log("The value is neither 1 nor 3.")
    break;
} 