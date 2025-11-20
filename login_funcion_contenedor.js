document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. MANEJO DEL MODAL DE CREAR CUENTA (Se mantiene)
    // ----------------------------------------------------
    const openRegisterButton = document.getElementById('open-register-modal');
    const closeRegisterButton = document.getElementById('close-register-modal');
    const registerModal = document.getElementById('register-modal');

    if (openRegisterButton) openRegisterButton.addEventListener('click', (e) => {
        e.preventDefault();
        registerModal.style.display = 'flex';
    });
    if (closeRegisterButton) closeRegisterButton.addEventListener('click', () => {
        registerModal.style.display = 'none';
    });

    // ----------------------------------------------------
    // 2. MANEJO DE LA SECUENCIA DE RECUPERACIÓN (NUEVO)
    // ----------------------------------------------------
    
    // Referencias para el Paso 1
    const openRecoverButton = document.getElementById('open-recover-modal');
    const recoverModalStep1 = document.getElementById('recover-modal-step1');
    const closeStep1Button = document.getElementById('close-recover-modal-step1');
    const goToStep2Button = document.getElementById('go-to-step2');
    
    // Referencias para el Paso 2
    const recoverModalStep2 = document.getElementById('recover-modal-step2');
    const backToStep1Button = document.getElementById('back-to-step1');

    // ** Lógica para ABRIR el Paso 1 **
    if (openRecoverButton) openRecoverButton.addEventListener('click', (e) => {
        e.preventDefault();
        // Cierra cualquier otro modal abierto (como el de registro)
        registerModal.style.display = 'none'; 
        // Abre el Paso 1
        recoverModalStep1.style.display = 'flex';
    });

    // ** Lógica para CERRAR el Paso 1 (Atrás) **
    if (closeStep1Button) closeStep1Button.addEventListener('click', () => {
        recoverModalStep1.style.display = 'none';
    });

    // ** Lógica para pasar del Paso 1 al Paso 2 (Botón "Recuperar") **
    if (goToStep2Button) goToStep2Button.addEventListener('click', (e) => {
        e.preventDefault();
        // Validación básica del correo
        const emailRecoverInput = document.getElementById('email-recover');
        const emailVal = emailRecoverInput ? emailRecoverInput.value.trim() : '';
        if (!emailVal || typeof isValidEmail === 'function' && !isValidEmail(emailVal)) {
            alert('Por favor ingrese un correo electrónico válido para recuperar su contraseña.');
            return;
        }

        // Simular envío de código: generar 4 dígitos y guardarlos en una variable global temporal
        const code = Math.floor(1000 + Math.random() * 9000).toString();
        window.__recoverCode = code; // variable global temporal
        console.log('Código de recuperación (simulado):', code);

        // Mostrar mensaje en la UI del paso 2 para pruebas (simulado)
        const recoverSentMessage = document.getElementById('recoverSentMessage');
        if (recoverSentMessage) {
            recoverSentMessage.style.display = 'block';
            recoverSentMessage.textContent = 'Código enviado (simulado): ' + code + ' — revisa tu correo o SMS.';
        }

        // Cierra el Paso 1 y abre el Paso 2
        recoverModalStep1.style.display = 'none';
        recoverModalStep2.style.display = 'flex';
    });

    // ** Lógica para regresar del Paso 2 al Paso 1 (Botón "Atrás") **
    if (backToStep1Button) backToStep1Button.addEventListener('click', () => {
        // Cierra el Paso 2
        recoverModalStep2.style.display = 'none';
        // Abre de nuevo el Paso 1
        recoverModalStep1.style.display = 'flex';
    });

    // Manejar envío del formulario del Paso 2 (validar código)
    const recoverFormStep2 = document.getElementById('recoverFormStep2');
    if (recoverFormStep2) {
        recoverFormStep2.addEventListener('submit', (e) => {
            e.preventDefault();
            const codeInput = document.getElementById('code-recover');
            const entered = codeInput ? codeInput.value.trim() : '';
            const expected = window.__recoverCode || null;
            if (!expected) {
                alert('No se ha enviado ningún código aún. Por favor solicite el código primero.');
                // Volver al paso 1
                recoverModalStep2.style.display = 'none';
                recoverModalStep1.style.display = 'flex';
                return;
            }
            if (entered === expected) {
                alert('Código correcto. Ahora puede establecer una nueva contraseña o iniciar sesión.');
                // Cerrar modal y limpiar
                recoverModalStep2.style.display = 'none';
                window.__recoverCode = null;
                if (codeInput) codeInput.value = '';
            } else {
                alert('Código incorrecto. Por favor verifique el código enviado.');
            }
        });
    }

});