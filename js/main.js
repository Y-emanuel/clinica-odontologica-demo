// =============================================================
// 1. NAVBAR MOBILE TOGGLE
// =============================================================
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerIcon = document.getElementById('hamburger-icon');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            const isOpen = !mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden');
            if (isOpen) {
                hamburgerIcon.innerHTML =
                    '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
            } else {
                hamburgerIcon.innerHTML =
                    '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
            }
        });

        mobileMenu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                hamburgerIcon.innerHTML =
                    '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
            });
        });
    }
});

// =============================================================
// 2. FORMULARIO → WHATSAPP (sin emojis)
// =============================================================
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formTurno');
    const numeroWhatsApp = '5491111111111'; // Número ficticio

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const especialidad = document.getElementById('especialidad').value;
            const fecha = document.getElementById('fecha').value;
            const hora = document.getElementById('hora').value;
            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const consentimiento = document.getElementById('consentimiento').checked;

            if (!especialidad || !fecha || !hora || !nombre || !telefono) {
                alert('⚠️ Por favor, completá todos los campos obligatorios.');
                return;
            }
            if (!consentimiento) {
                alert('⚠️ Debes aceptar el consentimiento para continuar.');
                return;
            }

            const mensaje =
                '*Nuevo turno odontologico - Clinica Dental Sonrisa*\n\n' +
                'Especialidad: ' + especialidad + '\n' +
                'Fecha: ' + fecha + '\n' +
                'Hora: ' + hora + '\n' +
                'Paciente: ' + nombre + '\n' +
                'Contacto: ' + telefono + '\n\n' +
                '---\n' +
                'Este mensaje fue generado desde la landing page de la clinica.\n' +
                'Por favor, confirmar disponibilidad respondiendo a este mensaje.';

            const url = 'https://wa.me/' + numeroWhatsApp + '?text=' + encodeURIComponent(mensaje);
            window.open(url, '_blank');
            alert('✅ ¡Turno solicitado! Abriendo WhatsApp para enviarlo...');
        });
    }
});

// =============================================================
// 3. FAQ (ACORDEÓN)
// =============================================================
function toggleFaq(el) {
    const answer = el.nextElementSibling;
    const icon = el.querySelector('.faq-icon');
    if (answer.classList.contains('open')) {
        answer.classList.remove('open');
        icon.classList.remove('rotated');
    } else {
        document.querySelectorAll('.faq-answer.open').forEach(function(item) {
            item.classList.remove('open');
            item.previousElementSibling.querySelector('.faq-icon').classList.remove('rotated');
        });
        answer.classList.add('open');
        icon.classList.add('rotated');
    }
}

console.log('🚀 Clínica Dental Sonrisa · Landing Page con JS externalizado cargada correctamente.');