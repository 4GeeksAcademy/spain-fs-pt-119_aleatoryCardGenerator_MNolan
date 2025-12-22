import "./style.css";

window.onload = function () {
  
  const palos = [
    { simbolo: "♥", color: "rojo" },
    { simbolo: "♦", color: "rojo" },
    { simbolo: "♣", color: "negro" },
    { simbolo: "♠", color: "negro" }
  ];
  const valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  
  function cartaAleatoria() {
    const palo = palos[Math.floor(Math.random() * palos.length)];
    const valor = valores[Math.floor(Math.random() * valores.length)];
    return { valor, palo };
  }

  function mostrarCarta(carta) {
    const text = `${carta.valor}${carta.palo.simbolo}`;
    const color = carta.palo.color;

    document.getElementById("tl").textContent = text;
    document.getElementById("br").textContent = text;
    document.getElementById("mid").textContent = carta.palo.simbolo;

    document.querySelectorAll(".corner, .mid").forEach(el => {
      el.classList.remove("rojo", "negro");
      el.classList.add(color);
    });
  }

  function nuevaCarta() {
    const carta = cartaAleatoria();
    mostrarCarta(carta);
  }
  nuevaCarta();

  
  document.getElementById("nuevaCartaBtn").addEventListener("click", nuevaCarta);

  
  setInterval(nuevaCarta, 10000);

  
  const btn = document.getElementById("cambiarTamaño");

  btn.addEventListener("click", () => {
    const carta = document.getElementById("carta");
    const ancho = document.getElementById("ancho").value;
    const alto = document.getElementById("alto").value;

    if (carta) {
      carta.style.width = ancho + "px";
      carta.style.height = alto + "px";
    }
  });

};