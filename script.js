const fechaMeta = document.getElementById("fecha-ano-nuevo");
const targetDate = new Date(fechaMeta.dataset.fecha).getTime();

const countdown = document.getElementById("countdown");
const card = document.getElementById("card");

const d = document.getElementById("days");
const h = document.getElementById("hours");
const m = document.getElementById("minutes");
const s = document.getElementById("seconds");

const btnDescargar = document.getElementById("btnDescargar");
const btnCompartir = document.getElementById("btnCompartir");

/* Cuenta regresiva */
const timer = setInterval(() => {
  const now = Date.now();
  const diff = targetDate - now;

  if (diff <= 0) {
    clearInterval(timer);
    countdown.style.display = "none";
    card.classList.remove("hidden");
    return;
  }

  d.textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
  h.textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
  m.textContent = Math.floor((diff / (1000 * 60)) % 60);
  s.textContent = Math.floor((diff / 1000) % 60);
}, 1000);

/* Descargar como imagen */
btnDescargar.addEventListener("click", () => {
  html2canvas(document.querySelector(".card"), { scale: 2 })
    .then(canvas => {
      const link = document.createElement("a");
      link.download = "Carta_Año_Nuevo.png";
      link.href = canvas.toDataURL();
      link.click();
    });
});

/* Compartir */
btnCompartir.addEventListener("click", () => {
  const texto = `🎆 ¡Feliz Año Nuevo!
Que este nuevo año esté lleno de éxitos y bendiciones.
— Ling Cristopher`;

  if (navigator.share) {
    navigator.share({ title: "Año Nuevo", text: texto });
  } else {
    alert("Descarga la imagen y compártela por WhatsApp 📸");
  }
});


/* 🎆 Fuegos artificiales */
function lanzarFuego() {
  const firework = document.createElement("div");
  firework.className = "firework";
  firework.style.left = Math.random() * window.innerWidth + "px";
  firework.style.top = Math.random() * window.innerHeight + "px";
  firework.style.boxShadow = `
    0 0 15px red,
    0 0 20px gold,
    0 0 25px cyan,
    0 0 30px violet
  `;
  document.body.appendChild(firework);

  setTimeout(() => firework.remove(), 1200);
}

/* Disparar fuegos cuando aparece la carta */
setInterval(() => {
  if (!card.classList.contains("hidden")) {
    lanzarFuego();
  }
}, 400);




const musica = document.getElementById("musica");

/* Reproducir música al abrir la carta */
function reproducirMusica() {
  musica.volume = 0.4;
  musica.play().catch(() => {
    console.log("Reproducción requiere interacción");
  });
}

/* Al mostrar la carta */
if (!card.classList.contains("hidden")) {
  reproducirMusica();
}