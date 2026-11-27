const gridContainer = document.querySelector("#grid-container");
const resizeButton = document.querySelector("#resize");

// Creamos la cuadrícula
function createGrid(size) {

  // Limpiamos la cuadrícula anterior
  gridContainer.innerHTML = "";

  for (let i = 0; i < size * size; i++) {

    const square = document.createElement("div");

    square.classList.add("square");

    square.style.width = (100 / size) + "%";
    square.style.height = (100 / size) + "%";

    let hoverCount = 0;

  square.addEventListener("mouseover", () => {

  const red = Math.floor(Math.random() * 256);
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);

  square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
  if (hoverCount < 10) {
        hoverCount++;
        square.style.opacity = 1 - hoverCount / 10;
}
});

    gridContainer.appendChild(square);
  }
}

// Creamos la cuadrícula inicial
createGrid(16);

// Botón para cambiar el tamaño
resizeButton.addEventListener("click", () => {

  const newSize = Number(prompt("¿Cuántos cuadrados por lado quieres?"));

  if (Number.isInteger(newSize) && newSize >= 1 && newSize <= 100) {
    createGrid(newSize);
  } else {
    alert("Introduce un número entero entre 1 y 100.");
  }

});