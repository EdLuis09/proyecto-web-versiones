//Selector de idioma
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("idioma");
    const lista = document.getElementById("idiomas");

    // Alternar clase 'activo' al hacer clic en el botón
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        lista.classList.toggle("activo");
    });

    // Cerrar lista si se hace clic fuera
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".language-selector")) {
            lista.classList.remove("activo");
        }
    });
});
