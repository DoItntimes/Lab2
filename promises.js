//Estado pending hilos
//Si no esperamos a que una asincrona termina, se considera pending
//Obtenemos un rejected y un estado Fullfilled

//fullfiles, tengo info nueva obtenida
//accion siguiente
//

//Rejected, tengo un manejo de error

books = [{ name: "El oso juancho" }];

const retrieveBooks = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const myBooks = books;
      if (!myBooks) {
        reject(new Error("Wrong"));
      }
      resolve(myBooks);
    }, 4000);
  });
};

retrieveBooks()
  .then((response) => {
    console.log("This is the book catalog");
    console.log(response);
  })
  .catch((err) => console.log(err.stack));
