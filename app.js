// Seleccionar los elementos HTML.
const input = document.getElementById('ingresar-tarea');
const boton = document.querySelector('button');
const listaDeTareas = document.getElementById('lista-de-tareas');

boton.addEventListener('click', agregarTarea);
input.addEventListener('keydown', (e) => {
  if (e.key == 'Enter') {
    agregarTarea();
  }
});

// Crear y agregar una tarea a la lista
function agregarTarea() {
  if (input.value) {
    // Crear contenedor de la tarea
    let tareaNueva = document.createElement('div');
    tareaNueva.classList.add('tarea');
  
    // Texto ingresado por el usuario
    let texto = document.createElement('p');
    texto.innerText = input.value;
    tareaNueva.appendChild(texto);
  
    // Contenedor de los iconos
    let iconos = document.createElement('div');
    iconos.classList.add('iconos'); 
    tareaNueva.appendChild(iconos);
  
    // Icono COMPLETAR
    let completar = document.createElement('i');
    completar.classList.add('bi', 'bi-check-circle-fill', 'icono-completar');
    completar.addEventListener('click', completarTarea);

    // NUEVO: Icono EDITAR
    let editar = document.createElement('i');
    editar.classList.add('bi', 'bi-pencil-square', 'icono-editar');
    editar.addEventListener('click', editarTarea);
  
    // Icono ELIMINAR
    let eliminar = document.createElement('i');
    eliminar.classList.add('bi', 'bi-trash3-fill', 'icono-eliminar');
    eliminar.addEventListener('click', eliminarTarea);
  
    // Unir todo
    iconos.append(completar, editar, eliminar);
    listaDeTareas.appendChild(tareaNueva);

    // Limpiar el input
    input.value = '';
  } else {
    alert('Por favor ingresa una tarea.');
  }
}

// Funciones de control
function completarTarea(e) {
  let tarea = e.target.closest('.tarea');
  tarea.classList.toggle('completada');
}

function eliminarTarea(e) {
  let tarea = e.target.closest('.tarea');
  tarea.remove();
}

// Función para EDITAR
function editarTarea(e) {
  let tarea = e.target.closest('.tarea');
  
  // Evitar editar si ya está completada (opcional)
  if (tarea.classList.contains('completada')) {
    alert("No puedes editar una tarea ya completada.");
    return;
  }

  let textoParrafo = tarea.querySelector('p');
  let textoActual = textoParrafo.innerText;
  
  // Usamos un prompt para la edición rápida
  let nuevoTexto = prompt("Edita tu tarea:", textoActual);
  
  if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
    textoParrafo.innerText = nuevoTexto.trim();
  }
}