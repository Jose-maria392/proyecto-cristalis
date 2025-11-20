// =======================================================
// === 1. LÓGICA PARA EL FORMULARIO DE INICIO DE SESIÓN (LOGIN) ===
// =======================================================

// A. Obtener elementos del DOM para LOGIN
const loginForm = document.getElementById('loginForm');
const loginEmailInput = document.getElementById('email');
const loginPasswordInput = document.getElementById('password');
const loginEmailError = document.getElementById('emailError');
const loginPasswordError = document.getElementById('passwordError');

// Función para validar el formato básico de un email (usada por ambos)
function isValidEmail(email) {
    // Regex simple para verificar formato básico de correo (ej: a@b.c)
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    return regex.test(email);
}

// B. Función principal de validación para LOGIN
function validateLoginForm(event) {
    // Detiene el envío normal del formulario para que JS haga la validación
    event.preventDefault(); 
    
    let isValid = true;

    // Obtener contenedor de aviso general
    const loginFormAlert = document.getElementById('loginFormAlert');
    if (loginFormAlert) { loginFormAlert.style.display = 'none'; loginFormAlert.textContent = ''; }

    // --- VALIDACIÓN DE CORREO ELECTRÓNICO (LOGIN) ---
    const emailValue = loginEmailInput.value.trim();
    loginEmailInput.classList.remove('input-error'); 
    loginEmailError.textContent = ''; 

    if (emailValue === '' || !isValidEmail(emailValue)) {
        loginEmailInput.classList.add('input-error');
        loginEmailError.textContent = 'Por favor introduzca un correo válido';
        isValid = false;
    }

    // --- VALIDACIÓN DE CONTRASEÑA (LOGIN) ---
    const passwordValue = loginPasswordInput.value;
    loginPasswordInput.classList.remove('input-error'); 
    loginPasswordError.textContent = ''; 

    // Condición: La contraseña NO tiene 8 dígitos
    if (passwordValue.length !== 8) { 
        loginPasswordInput.classList.add('input-error');
        loginPasswordError.textContent = 'Por favor introduzca una contraseña de 8 dígitos';
        isValid = false;
    }

    // --- ENVÍO DEL FORMULARIO (LOGIN) ---
    if (isValid) {
        // Redirigir al index.html si es válido
        alert('¡Inicio de sesión exitoso!');
        window.location.href = 'index.html';
    } else {
        // Mostrar aviso general si hay campos incorrectos
        if (loginFormAlert) {
            loginFormAlert.style.display = 'block';
            loginFormAlert.textContent = 'Por favor corrija los campos marcados antes de enviar.';
        }
    }
}

// C. Asignar el evento al formulario de LOGIN
if (loginForm) {
    loginForm.addEventListener('submit', validateLoginForm);
}


// ========================================================
// === 2. LÓGICA PARA EL FORMULARIO DE REGISTRO (REGISTER) ===
// ========================================================

// A. Obtener elementos del DOM para REGISTRO
const registerForm = document.getElementById('registerForm');

// Usamos nombres únicos para evitar conflictos con las variables de LOGIN
const registerUsernameInput = document.getElementById('username-reg');
const registerEmailInput = document.getElementById('email-reg');
const registerPasswordInput = document.getElementById('password-reg');

const registerUsernameError = document.getElementById('usernameError');
// Asumiendo que los mensajes de error para registro tienen IDs diferentes o son hijos directos en la estructura HTML anterior
// Si tienen los mismos IDs, solo se actualizará el último elemento encontrado. 
// Para un ejemplo robusto, se usa el patrón que asignaste al formulario de registro.
const registerEmailError = document.getElementById('emailError-reg') || document.getElementById('emailErrordos'); 
const registerPasswordError = document.getElementById('passwordError-reg') || document.getElementById('passwordErrordos');


// B. Función principal para validar el formulario de REGISTRO
function validateRegisterForm() {
    let isValid = true; 

    // --- 1. Validar Nombre de Usuario (REGISTRO) ---
    if (registerUsernameInput && registerUsernameInput.value.trim() === '') {
        registerUsernameInput.classList.add('input-error');
        if (registerUsernameError) registerUsernameError.textContent = 'Por favor introduzca un nombre de usuario';
        isValid = false;
    } else if (registerUsernameInput) {
        registerUsernameInput.classList.remove('input-error');
        if (registerUsernameError) registerUsernameError.textContent = '';
    }

    // --- 2. Validar Correo Electrónico (REGISTRO) ---
    if (registerEmailInput && !isValidEmail(registerEmailInput.value)) {
        registerEmailInput.classList.add('input-error');
        if (registerEmailError) registerEmailError.textContent = 'Por favor introduzca un correo valido';
        isValid = false;
    } else if (registerEmailInput) {
        registerEmailInput.classList.remove('input-error');
        if (registerEmailError) registerEmailError.textContent = '';
    }

    // --- 3. Validar Contraseña (8 dígitos exactos) (REGISTRO) ---
    if (registerPasswordInput && registerPasswordInput.value.length !== 8) {
        registerPasswordInput.classList.add('input-error');
        if (registerPasswordError) registerPasswordError.textContent = 'Por favor cree una contraseña de 8 dígitos';
        isValid = false;
    } else if (registerPasswordInput) {
        registerPasswordInput.classList.remove('input-error');
        if (registerPasswordError) registerPasswordError.textContent = '';
    }

    return isValid;
}

// C. Escuchamos el evento de envío del formulario de REGISTRO
if (registerForm) {
    registerForm.addEventListener('submit', function(event) {
        // Evita que el formulario se envíe por defecto
        event.preventDefault(); 
        // Ejecuta la validación
        const registerFormAlert = document.getElementById('registerFormAlert');
        if (registerFormAlert) { registerFormAlert.style.display = 'none'; registerFormAlert.textContent = ''; }

        if (validateRegisterForm()) {
            // Si todos los campos son válidos, redirige a index.html
            alert('Formulario de Registro validado con éxito. Redireccionando a index.html...');
            window.location.href = 'index.html';
        } else {
            // Mostrar aviso general si falla
            if (registerFormAlert) {
                registerFormAlert.style.display = 'block';
                registerFormAlert.textContent = 'Completa los campos requeridos marcados.';
            }
            console.log('Validación de registro fallida. Revise los campos.');
        }
    });

    // Opcional: Validar al perder el foco (Blur event) para mejor UX
    if (registerUsernameInput) registerUsernameInput.addEventListener('blur', validateRegisterForm);
    if (registerEmailInput) registerEmailInput.addEventListener('blur', validateRegisterForm);
    if (registerPasswordInput) registerPasswordInput.addEventListener('blur', validateRegisterForm);
}