// Menú hamburguesa
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", (e) => {
  e.stopPropagation(); // evita que se cierre al hacer clic en el mismo botón
  navMenu.classList.toggle("active");
});

// Cierra el menú al hacer clic fuera
document.addEventListener("click", () => {
  navMenu.classList.remove("active");
});

// Evita que el menú se cierre al hacer clic dentro
navMenu.addEventListener("click", (e) => {
  e.stopPropagation();
});
// Cambio de idioma (placeholder funcional)
function cambiarIdioma(lang) {
  if (lang === "en") {
    alert("Cambio a inglés activado (pendiente de contenido multilenguaje)");
  }
}

const langSwitch = document.getElementById("langSwitch");

langSwitch.addEventListener("click", function (e) {
  e.stopPropagation();
  langSwitch.classList.toggle("open");
});

// Cierra si se hace clic fuera
document.addEventListener("click", function () {
  langSwitch.classList.remove("open");
});

// Agregar sombra al header cuando se hace scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

// === SCROLLSPY AUTOMÁTICO PARA MENÚ Y SUBMENÚ ===

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

// Función para actualizar el estado activo
function updateActiveLink() {
  let scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120; // Ajuste para el header
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");

          const parentSubmenu = link.closest(".submenu");
          if (parentSubmenu) {
            const parentLink = link.closest(".has-submenu")?.querySelector("a[href]");
            if (parentLink) parentLink.classList.add("active");
          }
        }
      });
    }
  });
}

// Ejecutar al cargar y al hacer scroll
window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);

document.addEventListener("DOMContentLoaded", () => {
  const langSwitch = document.getElementById("langSwitch");
  const langWrapper = langSwitch.closest(".lang-wrapper");

  langSwitch.addEventListener("click", (e) => {
    e.stopPropagation(); // Evita que el clic se propague
    langWrapper.classList.toggle("open");
  });

  // Cierra el dropdown si se hace clic fuera
  document.addEventListener("click", () => {
    langWrapper.classList.remove("open");
  });
});


// Mostrar/ocultar submenús en móviles
document.querySelectorAll('.submenu-toggle').forEach(toggle => {
  toggle.addEventListener('click', function (e) {
    const parent = this.closest('.has-submenu');
    
    // Evita el scroll automático al anchor
    e.preventDefault();

    // Cierra otros submenús abiertos (opcional)
    document.querySelectorAll('.has-submenu').forEach(item => {
      if (item !== parent) item.classList.remove('open');
    });

    // Alterna el estado del submenú actual
    parent.classList.toggle('open');
  });
});
