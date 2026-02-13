let clave="Dayana";

function verificar(){
let pass=document.getElementById("password").value;

if(pass===clave){
document.getElementById("login").classList.add("hidden");
document.getElementById("abrir").classList.remove("hidden");
}else{
document.getElementById("error").innerText="❌ Contraseña incorrecta";
}
}

function abrirCarta(){

document.querySelector(".sobre").classList.add("abierto");

setTimeout(()=>{
document.getElementById("abrir").classList.add("hidden");
document.getElementById("carta").classList.remove("hidden");
crearCorazonesCarta();
},900);

}

/* corazones fondo */
for(let i=0;i<40;i++){
let h=document.createElement("span");
h.innerText="💖";
h.style.left=Math.random()*100+"%";
h.style.animationDuration=(6+Math.random()*6)+"s";
document.querySelector(".hearts").appendChild(h);
}

function crearCorazonesCarta(){
let cont=document.querySelector(".hearts-carta");

for(let i=0;i<30;i++){
let h=document.createElement("span");
h.innerText="❤️";
h.style.left="50%";
h.style.top="50%";

let x=(Math.random()*600-300)+"px";
let y=(Math.random()*600-300)+"px";

h.style.setProperty("--x",x);
h.style.setProperty("--y",y);

cont.appendChild(h);
}
}
