function saludar() {
  console.log("Hola, esta es una funcion asincrona");
}

let timerId = setTimeout(saludar(), 2000);
// clearTimeout(timerId);
// console.log("No deberia salir el mensaje");

// saludar();
