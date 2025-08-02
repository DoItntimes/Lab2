function esPrimo(number) {
  if (number === 1) {
    return "no es primo";
  }
  flag = 1;

  for (let i = 2; i < number; i++) {
    if (!flag) break;

    if (number % i === 0) {
      //console.log(i);
      flag = 0;
    }
  }
  return flag ? "es primo" : "no es primo";
}

number = 30;
console.log(number + " " + esPrimo(number));

console.log("-----------------------------------------");

let A = [5, 4, 3, 20, 2, 1];

function bubbleSort(A) {
  for (let i = 0; i < A.length - 1; i++) {
    for (let j = 0; j < A.length - i - 1; j++) {
      if (A[j] > A[j + 1]) {
        let aux = A[j];
        A[j] = A[j + 1];
        A[j + 1] = aux;
      }
    }
  }

  console.log(A);
}

bubbleSort(A);

console.log("-----------------------------------------");

let miNumero = 5;

function imprimirNumero(n, repetir) {
  let flag = 1;
  let aux = n;
  for (let i = 1; i <= n * 2 - 1; i++) {
    if (flag) {
      console.log(repetir(n, aux));
      aux--;
      if (aux === 0) {
        aux += 2;
        flag = 0;
      }
    } else {
      console.log(repetir(n, aux));
      aux++;
    }
  }
}

function repetir(n, aux) {
  let str = "";
  for (let i = 1; i <= n; i++) {
    str += aux;
  }
  return str;
}

imprimirNumero(miNumero, repetir);

console.log("-----------------------------------------");

let miFrase = "abccbaba";
//let miFrase = "la ruta natural";

function isPalindromo(miFrase) {
  let frase = "";
  for (let i of miFrase) {
    if (i != " ") frase += i;
  }

  let flag = true;
  for (let i = 0; i < parseInt(frase.length / 2); i++) {
    if (frase[i] != frase[frase.length - i - 1]) {
      flag = false;
    }
  }
  return flag;
}

if (isPalindromo(miFrase)) {
  console.log(miFrase + " es Palindromo");
} else {
  console.log(miFrase + " NO es Palindromo");
}
