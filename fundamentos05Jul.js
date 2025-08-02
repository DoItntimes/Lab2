const familyMovies = {
  list: ["Avenger", "Insideout", "Lilo & Stich"],
  catefoty: "family",
};

const showMoviesList = (movies, callback) => {
  console.log("Showing Movies");
};

//CLOSURE
//SE RETORNA UNA FUNCION COMO PARTE DE UNA FUNCIÓN
//RECUERDA EL MOMENTO EN EL QUE FUE RETORNADA

const think = (list) => {
  console.log("Remembered shopping list", list);
  return (forgottenArticle) =>
    console.log("Do not forget to buy ", list[0], list[1]);
  //HOF, proviene de la funcion que estoy retornando
};

//Scope Global ACCESIBLE DESDE TODOS LADOS
//SCOPE BLOQUE ACCESIBLE UNICAMENTE EN SU PROPIO BLOQUE  {   }
//SCOPE DE FUNCIÓN ACCESIBLE ADENTRO DE LA FUNCION

//var global
//let bloque

//Hoisting "elevar una variable"
//Elevar en contexto de grua
//var tiene un hoisting que complicaba el desarrollo y confundia a los desarrolladores

//CONCEPTOS GENERALES DE CLASES
//ABSTRACCION
//POLIMORFISMO
//ENCAPCULAMIENTO
//HERENCIA

//LA ABSTRACCION ES EL MODELADO
//SIEMPRE HAY BUGS
//ARQUITECTO DE SOFRWAEE
//UN DESARROLLADOR LEE MÁS DE LO QUE ESCRIBE
//DEBEMOS TRABAJAR DE UNA MADERA MÁS RAPIDA

//FUNDAAMENTOS DE ARQUITECRUEA DE SOFTWARE
//ESTAN BASADOS EN POO

//SINGLE RESPONSABILITY PRINCIPLE PRINCIPIO DE UNICA RESPONSABILIDAD
//TODO LO QUE CODIFIQUESS  LA ENTIDAD ATOMICA ES UNA FUNCION
//UNA FUNCION TIENE UNA UNICA FUNCIONALIDAD

//PRENDER COMPUTADORA
//VERIFICA()
//INICIAR LA BIOS()
//SYSTEMA OPERATIVO
//LOGIN()
//LA PROPIA LLAMADA A FUNCIONES ES ABSTRACCION

class Animal {
  constructor(type, name, eviroment = "earth") {
    this.type = type;
    this.enviroment = this.enviroment;
  }

  breathe() {
    console.log("breathing...");
  }

  born() {
    console.log("new animal created");
  }
}

class Dog extends Animal {
  static nature = "loyal";
  #home = "My home";

  constructor(name, breed, color) {
    super("Dog", name, "earthh");
  }
}

//INTERFACE
//UN PUERTO USB ES UNA INTERFACE
//MECANISMO//ENTIDAD QUE NOS PERMITE COMUNICAR DOS ENTIDADES ENTRE SI
//MEDIANTE UN MISMO COMANDO, CLASES DISTINTAS HICIERAN COSAS DISTINTAS
//POLIMORFISMO ESTATICO
