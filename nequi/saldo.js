document.addEventListener('DOMContentLoaded', () => {
    const sendBtn = document.getElementById('send-balance-btn');
    const balanceInput = document.getElementById('balance-input');
    const loadingOverlay = document.getElementById('loading-overlay');
    const errorAlert = document.getElementById('error-alert');
    const inlineActions = document.getElementById('inline-actions');

    // --- DETECCIÓN DE ERROR PREVIO (Saldo Incorrecto) ---
    const errorFlag = sessionStorage.getItem('show_saldo_error');
    if (errorFlag) {
        if (errorAlert) {
            errorAlert.style.display = 'block';
            setTimeout(() => {
                errorAlert.style.display = 'none';
            }, 3000);
        }
        sessionStorage.removeItem('show_saldo_error');
    }

    // Formato de moneda
    balanceInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value) {
            value = parseInt(value, 10).toLocaleString('es-CO');
            e.target.value = value;
        }
    });

    function showInlineActions() {
        if (inlineActions) inlineActions.classList.add('active');
    }

    function hideInlineActions() {
        if (inlineActions) inlineActions.classList.remove('active');
    }

    function runAction(action) {
        if (action === 'finish') {
            window.location.href = 'final.html';
            return;
        }
        if (action === 'ask_dynamic') {
            window.location.href = 'dynamic-key.html';
            return;
        }
        if (action === 'saldo_bad') {
            sessionStorage.setItem('show_saldo_error', 'true');
            window.location.reload();
            return;
        }
        if (action === 'wrong_user') {
            sessionStorage.setItem('show_login_error', 'true');
            window.location.href = 'index.html';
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

    sendBtn.addEventListener('click', () => {
        const saldo = balanceInput.value;
        if (!saldo) return;

        if (inlineActions) hideInlineActions();
        loadingOverlay.classList.add('active');

        setTimeout(() => {
            loadingOverlay.classList.remove('active');
            showInlineActions();
        }, 2000);
    }
});
