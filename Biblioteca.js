class Biblioteca {
  constructor(libros) {
    this.libros = libros;
  }

  set newBook(libro) {
    this.libros.push(libro);
    //console.log("Se ha guaradado ",libro);
  }

  get getLibros() {
    return this.libros;
  }

  findLibro(isbn) {
    let libros = this.getLibros;
    return libros.find((L) => L.isbn === isbn);
  }

  imprimirLibros() {
    let libros = this.getLibros;
    for (let e of libros) {
      console.log("Nombre del libro: ", e.name, " isbn: ", e.isbn);
    }
  }
}

const libros = [
  {
    name: "Algebra Lineal",
    genero: "Academico",
    isbn: "0101-A",
  },
  {
    name: "Prog. Python",
    genero: "Academico",
    isbn: "0102-A",
  },
  {
    name: "Harry Potter",
    genero: "Fantasia",
    isbn: "0101-F",
  },
  {
    name: "Star Wars",
    genero: "Ciencia ficcion",
    isbn: "0101-C",
  },
];

const miBiblioteca = new Biblioteca(libros);

miBiblioteca.imprimirLibros();

const libroNuevo = {
  name: "prueba",
  genero: "test",
  isbn: "0000",
};

const libroNuevo2 = {
  name: "p",
  genero: "t",
  isbn: "2222",
};

const libroNuevo3 = {
  name: "pr",
  genero: "te",
  isbn: "3333",
};

miBiblioteca.newBook = libroNuevo;
miBiblioteca.newBook = libroNuevo2;
miBiblioteca.newBook = libroNuevo3;

const L = miBiblioteca.findLibro("0000");
console.log(L);

miBiblioteca.imprimirLibros();

//
