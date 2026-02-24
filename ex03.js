let primitivos = ["Boolean", "Number", "BigInt", "String", "Symbol", "undefined", "null"];
console.log("Tipos Primitivos:", primitivos);

let primBool = false;
let primNum = 9e3; 
let primBigInt = 10n;
let primString = `Número é ${primNum}`; 
let primUndef = undefined;
let primNull = null;
let primSymbol = Symbol();

console.log(primBool, primNum, primBigInt, primString, primUndef, primNull, primSymbol);

console.log("É um Symbol?", typeof primSymbol === "symbol"); 

let rio = "Mekong";
console.log("Tamanho da string (propriedade):", rio.length);
console.log("Terceira letra (método):", rio.charAt(2));