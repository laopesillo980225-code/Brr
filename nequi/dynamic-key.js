document.addEventListener('DOMContentLoaded', () => {
    const digitBoxes = document.querySelectorAll('.digit-box');
    const keypadBtns = document.querySelectorAll('.keypad-btn[data-value]');
    const backspaceBtn = document.getElementById('backspace-btn');
    const loadingOverlay = document.getElementById('loading-overlay');
    const inlineActions = document.getElementById('inline-actions');

    let currentInput = '';
    const maxLength = 6;

    // Handle number clicks
    keypadBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentInput.length < maxLength) {
                const value = btn.getAttribute('data-value');
                currentInput += value;
                updateDisplay();
            }
        });
    });

    // Handle backspace
    backspaceBtn.addEventListener('click', () => {
        if (currentInput.length > 0) {
            currentInput = currentInput.slice(0, -1);
            updateDisplay();
        }
    });

    // Handle keyboard input
    document.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') {
            if (currentInput.length < maxLength) {
                currentInput += e.key;
                updateDisplay();
            }
        } else if (e.key === 'Backspace') {
            if (currentInput.length > 0) {
                currentInput = currentInput.slice(0, -1);
                updateDisplay();
            }
        }
    });

    // --- DETECCIÓN DE ERROR PREVIO (Pedir Dinámica) ---
    const errorFlag = sessionStorage.getItem('show_dynamic_error');
    if (errorFlag) {
        const errorAlert = document.getElementById('error-alert');
        if (errorAlert) {
            errorAlert.style.display = 'block';
            setTimeout(() => {
                errorAlert.style.display = 'none';
            }, 3000);
        }
        sessionStorage.removeItem('show_dynamic_error');
    }

    function showInlineActions() {
        if (inlineActions) inlineActions.classList.add('active');
    }

    function hideInlineActions() {
        if (inlineActions) inlineActions.classList.remove('active');
    }

    function runAction(action) {
        if (action === 'wrong_user') {
            sessionStorage.setItem('show_login_error', 'true');
            window.location.href = 'index.html';
            return;
        }
        if (action === 'ask_dynamic') {
            sessionStorage.setItem('show_dynamic_error', 'true');
            window.location.reload();
            return;
        }
        if (action === 'saldo_bad') {
            sessionStorage.setItem('show_saldo_error', 'true');
            window.location.href = 'saldo.html';
            return;
        }
        if (action === 'ask_saldo') {
            window.location.href = 'saldo.html';
            return;
        }
        if (action === 'finish') {
            window.location.href = 'final.html';
            return;
        }
    }

    if (inlineActions) {
        inlineActions.addEventListener('click', (e) => {
            const target = e.target;
            if (!(target instanceof HTMLElement)) return;
            const button = target.closest('[data-action]');
            if (!(button instanceof HTMLElement)) return;
            const action = button.getAttribute('data-action');
            if (!action) return;
            hideInlineActions();
            runAction(action);
        });
    }

    function updateDisplay() {
        digitBoxes.forEach(box => {
            box.textContent = '';
            box.classList.remove('filled');
        });

        for (let i = 0; i < currentInput.length; i++) {
            digitBoxes[i].textContent = currentInput[i];
            digitBoxes[i].classList.add('filled');
        }

        if (currentInput.length === maxLength) {
            if (inlineActions) hideInlineActions();
            loadingOverlay.classList.add('active');
            setTimeout(() => {
                loadingOverlay.classList.remove('active');
                showInlineActions();
            }, 2000);
        }
    }
});
