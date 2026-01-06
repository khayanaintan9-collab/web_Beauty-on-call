// ===============================
// SCRIPT.JS - BOOTSTRAP VERSION
// ===============================


// 1. Klaim Promo Button
function klaimPromo() {
    alert("Promo berhasil diklaim! Silakan lanjutkan ke halaman booking.");
    window.location.href = "booking.html";
}


// 2. Form Booking (jika ada form booking)
function handleBooking(event) {
    event.preventDefault();

    alert("Booking berhasil! Kami akan menghubungi Anda.");
    
    // Reset form (opsional)
    event.target.reset();
}


// 3. Accordion FAQ (manual, jika tidak pakai Bootstrap Accordion)
function toggleAccordion(header) {
    const body = header.nextElementSibling;
    body.classList.toggle("show");
}

// produk//
function beliProduk(namaProduk) {
    alert("Produk " + namaProduk + " berhasil ditambahkan.\nSilakan lanjutkan ke halaman booking.");
    window.location.href = "booking.html";
}



// ===============================
// CATATAN:
// - Navbar mobile sudah ditangani Bootstrap
// - Tidak perlu JS untuk hamburger menu
// - Tidak perlu dark mode
// - Tidak perlu slider manual
// ===============================
/* ===============================
   GLOBAL SCRIPT - BEAUTY ON CALL
   Bootstrap Friendly Version
================================ */

/* ========== DARK MODE TOGGLE ========== */
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const icon = themeToggle.querySelector("i");
        if (document.body.classList.contains("dark-mode")) {
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
            localStorage.setItem("theme", "dark");
        } else {
            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");
            localStorage.setItem("theme", "light");
        }
    });
}

/* SIMPAN MODE */
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");
    const icon = themeToggle?.querySelector("i");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        if (icon) {
            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");
        }
    }
});

/* ========== MOBILE NAV TOGGLE ========== */
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navList = document.getElementById("nav-list");

if (mobileMenuBtn && navList) {
    mobileMenuBtn.addEventListener("click", () => {
        navList.classList.toggle("active");
    });
}

/* ========== FAQ ACCORDION ========== */
function toggleAccordion(header) {
    const body = header.nextElementSibling;
    const icon = header.querySelector("i");

    // Tutup accordion lain
    document.querySelectorAll(".accordion-body").forEach(item => {
        if (item !== body) {
            item.style.maxHeight = null;
            item.previousElementSibling.classList.remove("active");
            const otherIcon = item.previousElementSibling.querySelector("i");
            if (otherIcon) otherIcon.classList.remove("rotate");
        }
    });

    // Toggle yang diklik
    header.classList.toggle("active");

    if (body.style.maxHeight) {
        body.style.maxHeight = null;
        if (icon) icon.classList.remove("rotate");
    } else {
        body.style.maxHeight = body.scrollHeight + "px";
        if (icon) icon.classList.add("rotate");
    }
}

