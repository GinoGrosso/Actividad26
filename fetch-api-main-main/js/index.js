// Aquí realizamos un la consulta de la promesa, esperando su respuesta asíncrona
fetch('https://randomuser.me/api/')
    .then(response => {
        return response.json()
    })
    .then(data => {
        //manipulamos la respuesta
        console.log(data)
    });

// Función que renderiza los datos en la tarjeta
function renderizarDatosUsuario(usuario) {
    const tarjeta = document.querySelector(".tarjeta");

    tarjeta.innerHTML = `
        <img src="${usuario.picture.large}" alt="Foto de ${usuario.name.first}">
        <h2>${usuario.name.first} ${usuario.name.last}</h2>
        <p><strong>Email:</strong> ${usuario.email}</p>
    `;
}

// Función que pide usuario a la API
function pedirUsuario() {
    fetch('https://randomuser.me/api/')
        .then(response => response.json())
        .then(data => renderizarDatosUsuario(data.results[0]))
        .catch(error => console.error("Error:", error));
}

// Llamada inicial al cargar la página
pedirUsuario();

// Evento del botón
document.querySelector("#random").addEventListener("click", pedirUsuario);