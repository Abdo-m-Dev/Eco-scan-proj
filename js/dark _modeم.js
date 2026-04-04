// Dark / Light Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');

function applyDarkMode() {
    const dark = document.body.classList.contains('dark');

    // Navbar & Toggler
    document.querySelectorAll('.navbar, .navbar-toggler').forEach(el=>{
        el.classList.toggle('dark', dark);
    });

    // Hero
    document.querySelectorAll('.hero').forEach(el=>{
        el.classList.toggle('dark', dark);
    });

    // How It Works + CTA
    document.querySelectorAll('.howworks-section, .cta-dark').forEach(el=>{
        el.classList.toggle('dark', dark);
    });

    // Cards
    document.querySelectorAll('.point-card').forEach(el=>{
        el.classList.toggle('dark', dark);
    });

    // Footer
    document.querySelectorAll('footer').forEach(el=>{
        el.classList.toggle('dark', dark);
    });
}

// تحميل الصفحة: استرجاع آخر حالة
window.addEventListener('DOMContentLoaded', ()=>{
    if(localStorage.getItem('theme') === 'dark'){
        document.body.classList.add('dark');
    }
    applyDarkMode();
});

// Toggle عند الضغط على الزر
if(darkModeToggle){
    darkModeToggle.addEventListener('click', ()=>{
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
        applyDarkMode();
    });
}