
let galeria = document.querySelector(".galeria"); 
let modal = document.querySelector(".modal"); 
let imagenAmpliada = document.querySelector(".imagenAmpliada"); 
let cerrar = document.querySelector(".cerrar"); 


let carrusel = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; 


for (let i = 1; i <= carrusel.length; i++) {
  let img = document.createElement("img");
  img.src = `img/${i}.jpg`;           
  img.onclick = () => galerias(i);       
  galeria.appendChild(img);              
}


function galerias(num) {
  alert(`Haz realizado un clic en la imagen No ${num}`); 
  imagenAmpliada.src = `img/${num}.jpg`; 
  modal.style.display = "flex";          
}

cerrar.onclick = () => {
  modal.style.display = "none"; 
};


