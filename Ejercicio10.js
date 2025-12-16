let numero = parseInt(prompt("Ingrese un número entre 1 y 10:"));
let tabla = [];

for (let i = 10; i >= 1; i--) {
  tabla.push(`${numero} x ${i} = ${numero * i}`);
}

console.log("Tabla de multiplicar decreciente:");
document.writeln(`<h3>Tabla de multiplicar decreciente del ${numero}:</h3>`);

tabla.forEach(linea => {
  console.log(linea);
  document.writeln(`${linea}<br>`);
});
