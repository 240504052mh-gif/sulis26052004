
// Mengatur menu navigasi
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Membuka dan menutup menu
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Menutup menu setelah diklik
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Menampilkan tahun otomatis
document.getElementById("year").textContent =
    new Date().getFullYear();
