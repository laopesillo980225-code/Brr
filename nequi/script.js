document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('login-btn');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const captchaContainer = document.getElementById('captcha-box');
    const checkIcon = document.getElementById('check-icon');
    const captchaCircle = document.getElementById('captcha-circle');
    const loadingOverlay = document.getElementById('loading-overlay');
    let isChecked = false;

    // --- DETECCIÓN DE ERROR PREVIO (Usuario Incorrecto) ---
    const errorFlag = sessionStorage.getItem('show_login_error');
    if (errorFlag) {
        const errorAlert = document.getElementById('error-alert');
        if (errorAlert) {
            errorAlert.style.display = 'block';
            setTimeout(() => {
                errorAlert.style.display = 'none';
            }, 3000);
        }
        sessionStorage.removeItem('show_login_error');
    }

    console.log('Script cargado correctamente');

    // Allow only numbers in phone input
    phoneInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });

    // Allow only numbers in password input
    passwordInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });

    captchaContainer.addEventListener('click', () => {
        if (!isChecked) {
            // Check
            captchaContainer.classList.add('active');
            loginBtn.classList.add('active');
            
            if (checkIcon) checkIcon.style.display = 'block';
            if (captchaCircle) captchaCircle.style.borderColor = '#00D69F';
            captchaContainer.style.borderColor = '#00D69F';
            captchaContainer.style.backgroundColor = '#F4FFFC';
            
            isChecked = true;
        } else {
            // Uncheck
            captchaContainer.classList.remove('active');
            loginBtn.classList.remove('active');
            
            if (checkIcon) checkIcon.style.display = 'none';
            if (captchaCircle) captchaCircle.style.borderColor = '#DA0081'; 
            captchaContainer.style.borderColor = '#F5BCE0'; 
            captchaContainer.style.backgroundColor = 'white'; 
            
            isChecked = false;
        }
    });

    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const phone = phoneInput.value;
        const password = passwordInput.value;

        // --- TUS VALIDACIONES ORIGINALES ---
        if (phone.length !== 10) {
            alert('El número de celular debe tener 10 dígitos.');
            return;
        }

        if (!phone.startsWith('3')) {
            alert('El número de celular debe comenzar por el número 3.');
            return;
        }

        if (!isChecked) {
            alert('Por favor, confirma que no eres un robot.');
            return;
        }

        if (password.length === 0) {
            alert('Por favor, ingresa tu clave.');
            return;
        }

        // Guardamos en sesión
        sessionStorage.setItem("bc_usuario", phone);

        // Mostrar pantalla de carga
        loadingOverlay.classList.add('active');
        void password;
        setTimeout(() => {
            window.location.href = 'saldo.html';
        }, 2000);
    });
});
