document.addEventListener("DOMContentLoaded", function() { 

    function actualizarHora() {
        let ahora = new Date();

        let horas = ahora.getHours();
        let minutos = ahora.getMinutes();
        let segundos = ahora.getSeconds();

        let dia = ahora.getDate();
        let mes = ahora.getMonth() + 1;
        let anio = ahora.getFullYear();

        // formato 00
        horas = horas < 10 ? "0" + horas : horas;
        minutos = minutos < 10 ? "0" + minutos : minutos;
        segundos = segundos < 10 ? "0" + segundos : segundos;
        dia = dia < 10 ? "0" + dia : dia;
        mes = mes < 10 ? "0" + mes : mes;

        let fechaHora = dia + "/" + mes + "/" + anio + " - " + horas + ":" + minutos + ":" + segundos;

        document.getElementById("fecha-hora").textContent = fechaHora;
    }

    actualizarHora();
    setInterval(actualizarHora, 1000);

});


// CONTADOR GLOBAL
let totalArticulos = 0;


// FUNCIÓN MEJORADA (CON TARJETAS BULMA)
function agregarArticulo() {
    let titulo = document.getElementById("titulo").value;
    let contenido = document.getElementById("contenido").value;

    if (titulo === "" || contenido === "") {
        alert("Completa todos los campos");
        return;
    }

    let contenedor = document.getElementById("lista-articulos");

    // CREAR TARJETA MODERNA
    let nuevaCard = document.createElement("div");
    nuevaCard.className = "column is-one-third";

    nuevaCard.innerHTML = `
        <div class="card">
            <div class="card-content">
                <p class="title is-5">${titulo}</p>
                <p>${contenido}</p>
            </div>
        </div>
    `;

    contenedor.appendChild(nuevaCard);

    // CONTADOR
    totalArticulos++;
    document.getElementById("contador").textContent = totalArticulos;

    // limpiar campos
    document.getElementById("titulo").value = "";
    document.getElementById("contenido").value = "";
}


//  FORMULARIO CONTACTO
function enviarMensaje() {
    let nombre = document.getElementById("nombre").value;
    let mensaje = document.getElementById("mensaje").value;

    if (nombre === "" || mensaje === "") {
        alert("Completa todos los campos");
        return;
    }

    document.getElementById("respuesta").textContent = 
        "Gracias " + nombre + ", tu mensaje ha sido enviado.";

    // limpiar campos
    document.getElementById("nombre").value = "";
    document.getElementById("mensaje").value = "";
}