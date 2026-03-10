// Lógica del menú hamburguesa
// src/js/main.js

// Lógica del menú hamburguesa
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-links li');

  // Función para alternar el menú
  const toggleNav = () => {
    // Alternar clase 'nav-active' en el menú
    nav.classList.toggle('nav-active');

    // Animar los links
    navLinks.forEach((link, index) => {
      if (link.style.animation) {
        link.style.animation = '';
      } else {
        link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
      }
    });

    // Animación del burger (opcional, para hacer una cruz)
    burger.classList.toggle('toggle');
  };

  // Agregar event listener al burger
  burger.addEventListener('click', toggleNav);

  // Opcional: Cerrar el menú si se hace click en un enlace
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('nav-active')) {
        toggleNav();
      }
    });
  });
});

// Añadir una pequeña animación para el icono del burger (opcional)
// Esto va en el CSS, pero lo mencionamos aquí para que tenga sentido.
// Necesitarías añadir esto a tu main.scss:
/*
.burger.toggle {
  .line1 {
    transform: rotate(-45deg) translate(-5px, 6px);
  }
  .line2 {
    opacity: 0;
  }
  .line3 {
    transform: rotate(45deg) translate(-5px, -6px);
  }
}
*/