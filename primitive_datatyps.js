/**
 * Worksheet 1, exercise 3
 */
const dataExString = "This is a String";
const dataExNumber = 5;
const dataExBoolean = true;
const dataExUndifined = undefined;

console.log(dataExString);
console.log(dataExNumber);
console.log(dataExBoolean);
console.log(dataExUndifined);

var testVar = "This is a String";
testVar = true;

var testVar = "This is a String";
var testVar = true;

console.log(testVar);

let testLet = 5;
testLet = 6;

console.log(testLet);

const testConst = 5;
//testConst = 6;



function compareUndefinedAndNull () {
    const compareUndefined = undefined;
    const compareNull = null;

    return compareUndefined == compareNull
    //return compareUndefined === compareNull
};

console.log(compareUndefinedAndNull());