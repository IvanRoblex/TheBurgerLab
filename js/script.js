// Archivo script.js para The Burger Lab
// Autor: Robles Altamirano Cesar Ivan
// Fecha: 11-09-2025

document.addEventListener('DOMContentLoaded', function() {

    // ===================================================================
    // Funcionalidad de Desplazamiento Suave para la Navegación
    // ===================================================================
    // Selecciona todos los enlaces de la navegación principal que tienen un ancla (#)
    const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

    // Itera sobre cada enlace para agregarle un evento de clic
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Previene el comportamiento por defecto del ancla (el salto brusco)
            e.preventDefault();

            // Obtiene el ID del objetivo desde el atributo href del enlace
            const targetId = this.getAttribute('href');
            
            // Selecciona el elemento de la sección correspondiente al ID
            const targetSection = document.querySelector(targetId);

            // Si la sección existe, se desplaza suavemente hacia ella
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth', // La animación de desplazamiento
                    block: 'start'      // Alinea la parte superior de la sección con la parte superior de la ventana
                });
            }
        });
    });


    // ===================================================================
    // Funcionalidad del Formulario de Contacto
    // ===================================================================
    // Selecciona el formulario de contacto por su ID
    const contactForm = document.getElementById('contactForm');

    // Agrega un evento 'submit' al formulario
    contactForm.addEventListener('submit', function(e) {
        // Previene que el formulario se envíe de la manera tradicional (recargando la página)
        e.preventDefault();

        // Simula el envío del formulario mostrando una alerta de confirmación
        alert('¡Mensaje enviado! Gracias por contactarnos.');

        // Limpia los campos del formulario después del "envío"
        this.reset();
    });

});