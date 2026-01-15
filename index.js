let code1 = 7 + 3;
let code2 = 100 / 2 - 10;
let code3 = (100 - 61) % 100;
const message = "The vault has been secured. The combination is:";
let codeA = code1 + "-" + code2 + "-" + code3;
let codeB = `${code1}-${code2}-${code3}`;
console.log(message, codeA, codeB);
