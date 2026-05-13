function iniciarMusica(){

    const musica = document.getElementById("musica");

    musica.play();

}

function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.classList.add("corazon");

    const emojis = ["💖","✨","💕","⭐","🌸"];

    corazon.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

    corazon.style.left = Math.random()*100 + "vw";

    corazon.style.fontSize = Math.random()*35 + 20 + "px";

    document.body.appendChild(corazon);

    setTimeout(()=>{

        corazon.remove();

    },6000);
}

setInterval(crearCorazon,200);