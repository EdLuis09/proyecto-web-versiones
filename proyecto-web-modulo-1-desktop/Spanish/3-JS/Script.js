function toggleLangDropdown() {
  const dropdown = document.getElementById("langDropdown");
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

function changeLanguage(lang) {
  alert("Idioma cambiado a: " + lang);
  document.getElementById("langDropdown").style.display = "none";
  // Lógica futura para cambiar idioma aquí
}

document.addEventListener('click', function (e) {
  const langBtn = document.querySelector('.lang-btn');
  const dropdown = document.getElementById('langDropdown');
  if (!langBtn.contains(e.target)) {
    dropdown.style.display = 'none';
  }
});
