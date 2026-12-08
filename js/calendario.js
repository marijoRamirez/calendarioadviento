document.addEventListener('DOMContentLoaded', () => {
    const totalDays = 24;
    const calendario = document.getElementById('calendario');
    const modal = document.getElementById('modal-regalo');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalCuerpo = document.getElementById('modal-cuerpo');
    const btnCerrar = document.getElementById('cerrar-modal');

    // Cambia a false cuando ya se lo entregues
    const MODO_PRUEBA = true;

    // Tipos disponibles: 'texto', 'imagen', 'pdf', 'cupon', 'audio'
    const sorpresasMaritimas = [
        {
            icono: '🐚',
            titulo: 'Día 1: El inicio',
            tipo: 'texto',
            mensaje: '¡Bienvenida a tu calendario, mochi! Aquí empieza nuestra cuenta regresiva...'
        },
        {
            icono: '📸',
            titulo: 'Día 2: Un recuerdo bonito',
            tipo: 'imagen',
            mensaje: 'De mis días favoritos contigo 💙',
            archivo: 'assets/fotos/foto1.jpg'
        },
        {
            icono: '💌',
            titulo: 'Día 3: Cartita para ti',
            tipo: 'pdf',
            mensaje: 'Te escribí algo especial, descárgalo y guárdalo.',
            archivo: 'assets/cartas/carta1.pdf',
            textoBoton: 'Descargar cartita (PDF)'
        },
        {
            icono: '🎟️',
            titulo: 'Día 4: Vale especial',
            tipo: 'cupon',
            mensaje: 'Válido por una cita donde tú eliges todo.',
            archivo: 'assets/cupones/cupon-cita.png',
            textoBoton: 'Descargar cupón'
        },
        // ... rellenas del día 5 al 23 con el tipo que quieras ...
        {
            icono: '🎶',
            titulo: 'Día 24: Para ti, mi mochi',
            tipo: 'audio',
            mensaje: 'Hice esta canción pensando en ti. Feliz Navidad 🎄💙',
            archivo: 'assets/audio/cancion-mochi.mp3'
        }
    ];

    // --- LÓGICA DEL POP-UP ---
    function abrirRegalo(sorpresa) {
        modalTitulo.textContent = sorpresa.titulo;
        let contenidoHTML = `<p class="modal-mensaje">${sorpresa.mensaje}</p>`;

        switch (sorpresa.tipo) {
            case 'imagen':
                contenidoHTML += `
                    <img src="${sorpresa.archivo}" alt="${sorpresa.titulo}" class="modal-img">
                `;
                break;

            case 'cupon':
                contenidoHTML += `
                    <img src="${sorpresa.archivo}" alt="Cupón" class="modal-img">
                    <a href="${sorpresa.archivo}" download class="btn-descarga">
                        ${sorpresa.textoBoton || 'Descargar cupón'}
                    </a>
                `;
                break;

            case 'pdf':
                contenidoHTML += `
                    <a href="${sorpresa.archivo}" download class="btn-descarga">
                        ${sorpresa.textoBoton || 'Descargar PDF'}
                    </a>
                `;
                break;

            case 'audio':
                contenidoHTML += `
                    <audio controls class="modal-audio" id="reproductor-regalo">
                        <source src="${sorpresa.archivo}" type="audio/mpeg">
                        Tu navegador no soporta el audio.
                    </audio>
                `;
                break;
        }

        modalCuerpo.innerHTML = contenidoHTML;
        modal.showModal();
    }

    function cerrarModal() {
        // Si estaba sonando la canción del día 24, la pausamos al cerrar
        const audio = document.getElementById('reproductor-regalo');
        if (audio) audio.pause();
        modal.close();
    }

    btnCerrar.addEventListener('click', cerrarModal);
    // Cerrar si hace clic fuera de la cajita del modal
    modal.addEventListener('click', (e) => {
        if (e.target === modal) cerrarModal();
    });

    // --- TOAST DE AVISO ---
    const toast = document.createElement('div');
    toast.className = 'toast-aviso';
    document.body.appendChild(toast);
    let toastTimeout;

    function mostrarAviso(mensaje) {
        toast.textContent = mensaje;
        toast.classList.add('visible');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('visible');
        }, 2600);
    }

    function puedeAbrirse(diaPuerta) {
        if (MODO_PRUEBA) return true;
        const hoy = new Date();
        return hoy.getMonth() === 11 && hoy.getDate() >= diaPuerta;
    }

    // --- GENERACIÓN DE PUERTAS ---
    const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
    daysArray.sort(() => Math.random() - 0.5);

    daysArray.forEach((dayNumber) => {
        // Fallback por si aún no llenas los 24 objetos mientras pruebas
        const sorpresa = sorpresasMaritimas[dayNumber - 1] || {
            icono: '🌊',
            titulo: `Día ${dayNumber}`,
            tipo: 'texto',
            mensaje: 'Sorpresa en construcción...'
        };

        const dayEl = document.createElement('div');
        dayEl.className = 'day';
        dayEl.innerHTML = `
            <div class="door">
                <div class="number">${dayNumber}</div>
            </div>
            <div class="bg-content">
                <span class="bg-emoji">${sorpresa.icono}</span>
                <span class="bg-text">Ver regalo</span>
            </div>
        `;

        const door = dayEl.querySelector('.door');
        const bgContent = dayEl.querySelector('.bg-content');

        door.addEventListener('click', () => {
            if (puedeAbrirse(dayNumber)) {
                const estaAbierta = door.classList.toggle('open');
                // Si la acaba de abrir, lanzamos el pop-up justo después de la animación 3D
                if (estaAbierta) {
                    setTimeout(() => abrirRegalo(sorpresa), 450);
                }
            } else {
                door.classList.remove('shake');
                void door.offsetWidth;
                door.classList.add('shake');
                mostrarAviso(`¡epera, mochi! este regalito se abre el ${dayNumber} de diciembre`);
            }
        });

        // Si ya abrió la puerta y cierra el pop-up, puede volver a tocar el fondo para reabrir el regalo
        bgContent.addEventListener('click', () => {
            if (door.classList.contains('open')) {
                abrirRegalo(sorpresa);
            }
        });

        calendario.appendChild(dayEl);
    });
});