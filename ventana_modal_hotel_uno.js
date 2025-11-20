// Variables para los elementos del DOM
const modal = document.getElementById('miModal');
const abrirBtn = document.getElementById('abrirModalBtn');
const cancelarBtn = document.getElementById('cancelarBtn');
const reservarAhoraBtn = document.getElementById('reservarAhoraBtn');
const selectIntegrantes = document.getElementById('integrantes');
const otroIntegrantesDiv = document.getElementById('otroIntegrantesDiv');
const cantidadOtroInput = document.getElementById('cantidadOtro');

// --- FUNCIONALIDAD PARA ABRIR Y CERRAR EL MODAL ---

// Abrir Modal al hacer clic en el botón "Reservar" principal
abrirBtn.onclick = function() {
    modal.style.display = 'block';
}

// Cerrar Modal al hacer clic en el botón "Cancelar"
cancelarBtn.onclick = function() {
    modal.style.display = 'none';
}

// Cerrar Modal si el usuario hace clic fuera del contenido del modal
window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// --- LÓGICA PARA EL CAMPO "INTEGRANTES" ---

selectIntegrantes.onchange = function() {
    if (selectIntegrantes.value === 'otro') {
        // Mostrar la casilla de texto para "Otro"
        otroIntegrantesDiv.classList.remove('input-hidden');
        cantidadOtroInput.setAttribute('required', 'required');
    } else {
        // Ocultar la casilla de texto para "Otro"
        otroIntegrantesDiv.classList.add('input-hidden');
        cantidadOtroInput.removeAttribute('required');
        cantidadOtroInput.value = ''; // Limpiar el valor
    }
}


// --- LÓGICA PARA EL BOTÓN "RESERVAR AHORA" ---

reservarAhoraBtn.onclick = function() {
    const nombre = document.getElementById('nombreHuesped').value;
    const fecha = document.getElementById('fechaReservacion').value;
    const tipoIntegrantes = selectIntegrantes.value;
    let integrantes = '';

    // Validar campos
    if (!nombre || !fecha || !tipoIntegrantes) {
        alert("Por favor, complete todos los campos requeridos (Nombre, Tipo de Reservación y Fecha).");
        return;
    }

    // Determinar el valor final de integrantes
    if (tipoIntegrantes === 'otro') {
        integrantes = cantidadOtroInput.value;
        if (!integrantes || isNaN(integrantes) || parseInt(integrantes) <= 0) {
             alert("Por favor, ingrese una cantidad válida de integrantes para la opción 'Otro'.");
             return;
        }
    } else if (tipoIntegrantes === '1-6') {
        integrantes = 'Familiar (1 a 6)';
    } else if (tipoIntegrantes === '1-12') {
        integrantes = 'Grupal (1 a 12)';
    } else if (tipoIntegrantes === '2') {
        integrantes = 'Pareja (2)';
    }


    // 1. Ocultar la ventana modal
    modal.style.display = 'none';

    // 2. Mostrar el mensaje de confirmación
    //const hotel = "La Montaña Mágica"; // Nombre del hotel
    //alert(`✅ ¡Reservación Exitosa!\n\nHuésped: ${nombre}\nTipo/Integrantes: ${integrantes}\nFecha: ${fecha}\nReservado en: ${hotel}`);

    // mensaje de confirmacion
    // Obtener referencias a los elementos del DOM
    const modalconfirmacion = document.getElementById('custom-modal');
    const modalMessage = document.getElementById('modal-message');
    const closeBtn = document.getElementById('close-modal-btn');

    // --- Función para mostrar el modal ---
    function showConfirmation(nombre, integrantes, fecha) {
        const hotel = "La Montaña Mágica"; // Nombre del hotel
    
        // Crear el mensaje personalizado
        const message = `✅ **¡Reservación Exitosa!**<br><br>
                        Huésped: ${nombre}<br>
                        Tipo/Integrantes: ${integrantes}<br>
                        Fecha: ${fecha}<br>
                        Reservado en: **${hotel}**`;

        // Insertar el mensaje en el contenido del modal
        modalMessage.innerHTML = message;

        // Mostrar el modal (cambiando su estilo 'display' a 'block')
        modalconfirmacion.style.display = 'block';
    }

    // --- Función para cerrar el modal ---
    function closeConfirmation() {
        // Ocultar el modal (cambiando su estilo 'display' a 'none')
        modalconfirmacion.style.display = 'none';
    }

    // --- Event Listener para el botón "Entendido" ---
    closeBtn.addEventListener('click', closeConfirmation);

    // Llama a la función para mostrar el mensaje
    showConfirmation(nombre, integrantes, fecha);

    // Opcional: Limpiar el formulario después de la reserva
    document.getElementById('nombreHuesped').value = '';
    document.getElementById('fechaReservacion').value = '';
    selectIntegrantes.value = '';
    otroIntegrantesDiv.classList.add('input-hidden');
    cantidadOtroInput.value = '';
}