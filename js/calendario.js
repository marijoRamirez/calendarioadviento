document.addEventListener('DOMContentLoaded', () => {
    const totalDays = 24;
    const calendario = document.getElementById('calendario');
    const modal = document.getElementById('modal-regalo');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalCuerpo = document.getElementById('modal-cuerpo');
    const btnCerrar = document.getElementById('cerrar-modal');

    // Cambia a false cuando ya se lo entregues
    const MODO_PRUEBA = false;

    // Tipos disponibles: 'texto', 'imagen', 'pdf', 'cupon', 'audio'
    const sorpresasMaritimas = [
        {
            titulo: 'día 1: regalito inicial',
            tipo: 'texto',
            mensaje: 'hola mi mochiii, aquí empieza este bonito calendario de adviento, espero que te gute mucho'
        },
        {
            titulo: 'día 2: un recuerdito bonito',
            tipo: 'imagen',
            mensaje: 'esta fotito de nosotras me encanta mochi, esa cita fue muy especial',
            archivo: 'assets/fotos/fotito2.jpeg'
        },
        {
            titulo: 'día 3: cartita para ti',
            tipo: 'pdf',
            mensaje: 'te escribí algo especial, mochi, descárgalo y guárdalo.',
            archivo: 'assets/cartas/cartita1.pdf',
            textoBoton: 'descargar cartita (PDF)'
        },
        {
            titulo: 'día 4: cuponcito especial',
            tipo: 'cupon',
            mensaje: 'valido por un taladro para mochi',
            archivo: 'assets/cupones/cuponcito1.png',
            textoBoton: 'descargar cupón'
        },
        
        {
            titulo: 'día 5: un bonito dibujito',
            tipo: 'imagen',
            mensaje: 'este dibujo es para ti, mochi',
            archivo: 'assets/fotos/fotito1.jpg'
        },
        
        {
            titulo: 'día 6: cuponcito especial',
            tipo: 'cupon',
            mensaje: 'valido por una tarde de ver todas las peliculas de los juegos del hambre con mochi',
            archivo: 'assets/cupones/cuponcito2.png',
            textoBoton: 'descargar cupón'
        },
        
        {
            titulo: 'día 7: tutifoto!!!!',
            tipo: 'imagen',
            mensaje: 'es momento de una tutifoto',
            archivo: 'assets/fotos/tutifoto.jpeg'
        },
        
        {
            titulo: 'día 8: cartita bonita',
            tipo: 'pdf',
            mensaje: 'te escribí una cartita más mi mochi, espero que te guste mucho',
            archivo: 'assets/cartas/cartita2.pdf',
            textoBoton: 'descargar cartita (PDF)'
        },
        {
            titulo: 'día 9: cuponcito especial',
            tipo: 'cupon',
            mensaje: 'valido para jugar a los peinados',
            archivo: 'assets/cupones/cuponcito3.png',
            textoBoton: 'descargar cupón'
        },
        {
            titulo: 'día 10 (actividad): adelantito de chopecha especial',
            tipo: 'texto',
            mensaje: 'hola mochi, para nuestro aniversario, te preparé un adelanto de la chopecha del día 24 peeero para conseguirla tendrás que mandarme por mensajito con una fotito de tu recuerdo favorito de nosostras con la explicación de por qué ha sido tu recuerdo favorito, si me mandas eso, te daré el adelanto de la chopecha especial del día 24, te amooo <3'
        },
    ];

    // el popup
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
        const audio = document.getElementById('reproductor-regalo');
        if (audio) audio.pause();
        modal.close();
    }

    btnCerrar.addEventListener('click', cerrarModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) cerrarModal();
    });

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

    const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
    daysArray.sort(() => Math.random() - 0.5);

    daysArray.forEach((dayNumber) => {
        const sorpresa = sorpresasMaritimas[dayNumber - 1] || {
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
                <span class="bg-text">ver regalito</span>
            </div>
        `;

        const door = dayEl.querySelector('.door');
        const bgContent = dayEl.querySelector('.bg-content');

        door.addEventListener('click', () => {
            if (puedeAbrirse(dayNumber)) {
                const estaAbierta = door.classList.toggle('open');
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

        bgContent.addEventListener('click', () => {
            if (door.classList.contains('open')) {
                abrirRegalo(sorpresa);
            }
        });

        calendario.appendChild(dayEl);
    });
});