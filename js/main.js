// Initialize Feather Icons
document.addEventListener('DOMContentLoaded', () => {
    feather.replace();
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('glass-effect');
    } else {
        header.classList.remove('glass-effect');
    }
});

// Mobile Menu functionality
const mobileMenuButton = document.getElementById('mobile-menu-button');
const closeMobileMenuButton = document.getElementById('close-mobile-menu');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');

const toggleMobileMenu = (show) => {
    if (show) {
        mobileMenu.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    } else {
        mobileMenu.classList.add('hidden');
        document.body.style.overflow = '';
    }
};

mobileMenuButton.addEventListener('click', () => toggleMobileMenu(true));
closeMobileMenuButton.addEventListener('click', () => toggleMobileMenu(false));

mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
});

// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
