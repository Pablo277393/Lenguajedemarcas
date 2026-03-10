// Lógica de Tabs

// 1. Selecciona botones y paneles
const botones = document.querySelectorAll(".tab-btn");
// 2. Al hacer click en un botón:
botones.forEach(btn => {
  btn.addEventListener("click", function() {

  });
});
//    - Quita active de todos

//    - Pon active al clickeado

//    - Muestra el panel correspondiente (id en data-attribute)
const contenidos = document.querySelectorAll(".content");

botones.forEach(btn => {

  btn.addEventListener("click", function() {

    // quitar active de todos
    botones.forEach(b => b.classList.remove("active"));
    contenidos.forEach(c => c.classList.remove("active"));

    // activar botón pulsado
    this.classList.add("active");

    // leer data-target
    const target = this.dataset.target;

    // activar contenido correspondiente
    const contenido = document.getElementById(target);
    contenido.classList.add("active");

  });

});
