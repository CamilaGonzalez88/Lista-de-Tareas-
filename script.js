// Capturar elementos
const tareaInput = document.getElementById("tareaInput");
const agregarBtn = document.getElementById("agregarBtn");
const lista = document.getElementById("lista");

// Evento del botón agregar
agregarBtn.addEventListener("click", function(){

    // Obtener texto del input
    const texto = tareaInput.value;

    // Validar input vacío
    if(texto === ""){
        alert("Escribe una tarea");
        return;
    }

    // Crear elemento li
    const nuevaTarea = document.createElement("li");

    // Agregar texto
    nuevaTarea.innerHTML = `
        <span>${texto}</span>
        <button class="eliminar">Eliminar</button>
    `;

    // Agregar tarea a la lista
    lista.appendChild(nuevaTarea);

    // Capturar botón eliminar
    const botonEliminar = nuevaTarea.querySelector(".eliminar");

    // Evento eliminar
    botonEliminar.addEventListener("click", function(){
        nuevaTarea.remove();
    });

    // Limpiar input
    tareaInput.value = "";
});