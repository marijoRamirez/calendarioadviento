document.addEventListener('DOMContentLoaded', () => {
    const btnEntrar = document.getElementById('btn-entrar');
    const oceanOverlay = document.getElementById('ocean-transition');

    if (btnEntrar && oceanOverlay) {
        btnEntrar.addEventListener('click', (e) => {
            e.preventDefault();
            const destino = btnEntrar.getAttribute('href');
            oceanOverlay.classList.add('active');
            setTimeout(() => {
                window.location.href = destino;
            }, 1100);
        });
    }
});

window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        const oceanOverlay = document.getElementById('ocean-transition');
        if (oceanOverlay) oceanOverlay.classList.remove('active');
    }
});