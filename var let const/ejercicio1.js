// Ejercicio 1: Diferencias entre `var` y `let`
function displayMessage() {
    var message = "hello world"
    var message = "hola mundo" //si se pudo :D

    if (true) {
      let message = "hello, JavaScript"
      //let message = "hola JavaScropt" no se puede.
      console.log(message)
    }

    console.log(message)
  }
 // Llama a la función
  displayMessage();

// conclusion : a var la puedo redeclarar tanto como quiera y a let no, pero puedo hacer que la variable se llame igual siempre y cuando esten en bloques distintos ya que let funciona solo dentro de el if y var en la funcion


