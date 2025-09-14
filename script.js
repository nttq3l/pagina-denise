function mostrarMensaje() {
  document.getElementById("mensaje").innerText =
    "💖 Perdón por tantas peleas, pero deseo que logremos que esto funcione y podamos llegar a muchos meses más juntos 💖";
  document.getElementById("mensaje").style.display = "block";
}

// corazones flotando
function crearCorazon() {
  const corazon = document.createElement("div");
  corazon.classList.add("heart");
  corazon.innerHTML = "❤";
  corazon.style.left = Math.random() * 100 + "vw";
  corazon.style.fontSize = Math.random() * 20 + 15 + "px";
  document.body.appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, 6000);
}

setInterval(crearCorazon, 500);