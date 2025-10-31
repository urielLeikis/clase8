modooscuro=document.querySelector("#darkmode")

const cuerpoPag= document.body;

modooscuro.addEventListener("click",()=>{
    cuerpoPag.classList.toggle("oscuro");
})


const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const img1 = document.getElementById("el_grito");
const img2 = document.getElementById("la_gioconda");
const img3 = document.getElementById("la_noche_estrella");



function dibujar(){
    const margen=10;
    const yPos=250;
    const xPos=20;

    ctx.drawImage(img1,xPos,yPos);
    xPos += img1.width + margen;

    ctx.drawImage(img2,xPos,yPos);
    xPos += img2.width + margen;

    ctx.drawImage(img3,xPos,yPos);
}







