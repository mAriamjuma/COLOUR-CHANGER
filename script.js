const container=document.querySelector(".container");
const color=document.getElementById("Color");
const click =document.getElementById("click");

const colors=["#FFFF00","#0000FF","#83FF00"];
function changeColor(){
    RandomIndex=Math.floor(Math.random()*colors.length);
    currentColor=colors[RandomIndex];
    container.style.backgroundColor=currentColor;
    color.textContent=currentColor;
}
click.addEventListener("click",changeColor);