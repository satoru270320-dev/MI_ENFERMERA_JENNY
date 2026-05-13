function iniciarMusica(){

    const musica = document.getElementById("musica");

    musica.play();

}

function irRecuerdos(){

    window.location.href = "recuerdos.html";
}

const particles = document.querySelector(".particles");

for(let i = 0; i < 60; i++){

    const span = document.createElement("span");

    const emojis = ["💖","✨","💕","⭐"];

    span.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    span.style.left = Math.random() * 100 + "vw";

    span.style.fontSize = Math.random() * 30 + 15 + "px";

    span.style.animationDuration = Math.random() * 10 + 5 + "s";

    particles.appendChild(span);
}