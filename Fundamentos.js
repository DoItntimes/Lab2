console.log("Hola mundo");

console.group("Mi grupo de impresiones");
console.log("Esta es la primera impresion");
console.log("Esta es la segunda impresion");
console.log("Esta es la tercera impresion");
console.groupEnd();

// Convencin de nombres
//Vamos a usar camelCase

var a;
console.log(a);
var b = "Hola Mundo";
var c = 4.5;

//Ya no se usa var

console.log(`Probando comillas francesas ${a}`);

// Ahora suamos let para declarar variables
// Diferencias?

//const
//const c = "This ccannot change";
//c = "This can change";

// 15:39
// Todo es un objeto

let myString = "This is a new String";
myString = myString.toUpperCase(); //No modifica a la propia variable
console.log(myString);

let myStringg = "This is a new String";
console.log(myStringg.slice(5, 13));

// Buscar expresiones regulares en JS
let myStringgg = "This is a new String";
console.log(myStringgg.split(""));

//Coiercion (Forzar, por obligacion)
let pi = "3.34";
console.log(pi + 8.22);

// Array
let myArray = [1, " word"];
console.log(myArray);
//push unshift, pop shift

//indexOf
//Asignacion por referencia
let secondArray = myArray;
secondArray.pop();
console.log(myArray);

//Asignacion por valor
let third = [...myArray];

//includes
//splice(index, cuantos elementos a partir de ahi quieres borrar, que insertar, que insertar)
//Muy interessante el splice

//Objetos
let obj = {
  patas: 4,
  material: "Madera",
  precio: "599",
};

console.log(obj);

let attrName = "comoda";
obj[attrName] = true;

let { precio: v1, comoda: v2 } = obj;
console.log(v1, v2);

obj.obj2 = { a: 1, b: 2 };
console.log(obj);

//No es la mejor diea usar delete para eliminar elementos de los objetos,
//Un objeto no deberiamos utilizarlo para recorrelro en orden
//Sobre todo nos interesa ingresar a los elementos por nombre

let thirdObject = {
  ...obj,
  name: "Allan",
};

console.log(thirdObject);

let color = "red";
let model = "2025";

let fO = { color, model };
console.log(fO);

if ("15" == 15) {
  console.log("True");
} else {
  console.log("False");
}

// Comparar objetos === compara la direccipiin de memoria
//Retorna un true cuando var

if (!("a" in obj)) {
  console.log("got in");
} else {
  console.log("BAD");
}

//for in indice
//for of elemento

//Object.keys(OBJETO)
//Object.values(OBJETO)
//Object.entries(OBJETO)

//funciones

function sumNumbers(n1, n2) {
  return n1 + n2;
}

console.log(sumNumbers(5, 2));
// IMPORTANTE
const laptop = { price: 15, brand: "HP" };
function isExpansive(product) {
  const standart = 10;
  //let price = 'price'
  return product[price] > standart;
}

console.log(isExpansive(laptop));

//FUNCIONES ANONIMAS
