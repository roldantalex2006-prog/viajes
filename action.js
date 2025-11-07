// Smooth scrolling para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animación del navbar al hacer scroll
let prevScrollPos = window.pageYOffset;
const navbar = document.querySelector('.navbar');

window.onscroll = function() {
    const currentScrollPos = window.pageYOffset;
    if (prevScrollPos > currentScrollPos) {
        navbar.style.top = "0";
    } else {
        navbar.style.top = "-80px";
    }
    prevScrollPos = currentScrollPos;
}

// Manejo del formulario de contacto
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener los valores del formulario
        const formData = new FormData(this);
        const formValues = Object.fromEntries(formData.entries());
        
        // Aquí normalmente irían las validaciones y el envío del formulario
        console.log('Formulario enviado:', formValues);
        
        // Mensaje de éxito
        alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
        
        // Limpiar el formulario
        this.reset();
    });
}

// Animación de las tarjetas de destino al hacer hover
const cards = document.querySelectorAll('.destination-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});