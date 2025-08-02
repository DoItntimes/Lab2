const fs = require("node:fs/promises");
const read = require("node:readline");

const myRl = read.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const readFiles = async () => {
  try {
    const tLibros = await fs.readFile("./Libros.txt", "utf-8");
    return JSON.parse(tLibros);
  } catch (err) {
    return [];
  }
};

const mostrarLibros = (Libros) => {
  console.log("--- Catálogo actual de la biblioteca ---");
  for (let e of Libros) {
    console.log("Nombre: ", e.name, "   ISBN: ", e.isbn);
  }
};

const writeFiles = async (libro) => {
  const libroString = JSON.stringify(libro, null, 2);
  await fs.writeFile("./Libros.txt", libroString, "utf-8");
  console.log("Biblioteca editada exitosamente");
};

const askQuestion = (message) => {
  return new Promise((resolve, reject) => {
    myRl.question(message, (answer) => {
      resolve(answer);
    });
  });
};

(async () => {
  let arrayLibros = await readFiles();
  mostrarLibros(arrayLibros);

  let op = "";

  while (op !== "0") {
    let isbnB;
    op = await askQuestion(
      "\n1) Añadir libro\n2) Buscar por ISBN\n3) Actualizar por ISBN\n4) Eliminar por ISBN\n0) Salir\nOpción: "
    );

    switch (op) {
      case "1":
        const name = await askQuestion("Nombre del libro nuevo: ");
        const genero = await askQuestion("Género del libro nuevo: ");
        const isbn = await askQuestion("ISBN del libro nuevo: ");
        const libroNuevo = { name, genero, isbn };
        arrayLibros.push(libroNuevo);
        await writeFiles(arrayLibros);
        break;

      case "2":
        isbnB = await askQuestion("ISBN del libro buscado: ");
        const encontrado = arrayLibros.find((e) => e.isbn === isbnB);
        if (!encontrado) {
          console.log("No tenemos ese libro aquí.");
        } else {
          console.log(
            "Nombre: ",
            encontrado.name,
            " Género: ",
            encontrado.genero,
            " ISBN: ",
            encontrado.isbn
          );
        }
        break;

      case "3":
        isbnB = await askQuestion("ISBN del libro a actualizar: ");
        const index = arrayLibros.findIndex((e) => e.isbn === isbnB);
        if (index === -1) {
          console.log("No se encontró el libro.");
        } else {
          const nuevoNombre = await askQuestion("Nuevo nombre: ");
          const nuevoGenero = await askQuestion("Nuevo género: ");
          arrayLibros[index].name = nuevoNombre;
          arrayLibros[index].genero = nuevoGenero;
          await writeFiles(arrayLibros);
          console.log("Libro actualizado.");
        }
        break;

      case "4":
        isbnB = await askQuestion("ISBN del libro a eliminar: ");
        const antes = arrayLibros.length;
        arrayLibros = arrayLibros.filter((n) => n.isbn !== isbnB);
        if (arrayLibros.length === antes) {
          console.log("No se encontró ningún libro con ese ISBN.");
        } else {
          await writeFiles(arrayLibros);
          console.log("Libro eliminado.");
        }
        break;

      case "0":
        console.log("Cerrando la Biblioteca...");
        break;

      default:
        console.log("Opción no válida.");
    }
  }

  myRl.close();
})();
