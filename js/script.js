function accionGusto() {
    const texto = `
    🌹 Gracias por darle un pedacito de tu atención a estas palabras.  
    Puede que no sean un poema de Neruda, ni una canción de Sabina,  
    pero están escritas con un corazón que late más fuerte cuando piensa en vos.  
    Y si logré sacarte una sonrisa, aunque sea chiquita... ya valió la pena. 💖
    `;
    mostrarMensaje(texto, "positivo");
    document.body.style.background = "linear-gradient(135deg, #ffe6eb, #ffcce0)";
}

function accionMalo() {
    const texto = `
    💩 ¡Auch! Parece que mi musa se fue de vacaciones.  
    Prometo que la próxima vez traeré un ejército de poetas,  
    un par de guitarristas, y quizás hasta un mariachi para levantar esto. 🎺  
    Mientras tanto, quédate con esta joya de honestidad:  
    *Sí, puede que sea una mierda... pero al menos es una mierda con estilo.* 😎
    `;
    mostrarMensaje(texto, "negativo");
    document.body.style.background = "linear-gradient(135deg, #dcdcdc, #b0b0b0)";
}

function mostrarMensaje(texto, tipo) {
    const contenedor = document.getElementById("mensaje");
    contenedor.innerHTML = texto.replace(/\n/g, "<br>");
    contenedor.className = tipo + " visible";
}
