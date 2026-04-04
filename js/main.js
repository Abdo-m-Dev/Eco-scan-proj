// =======================
// Typing Effect
// =======================
const typingText = document.getElementById("typingText");
const words = ["Recycle smarter", "Save the planet", "Earn rewards"];
let i = 0, j = 0, currentWord = "", isDeleting = false;

function type() {
    if (!typingText) return;
    if (i >= words.length) i = 0;

    const fullWord = words[i];
    currentWord = isDeleting ? fullWord.substring(0, j--) : fullWord.substring(0, j++);
    typingText.textContent = currentWord;

    let speed = isDeleting ? 50 : 150;
    if (!isDeleting && j === fullWord.length) { speed = 1000; isDeleting = true; }
    else if (isDeleting && j < 0) { isDeleting = false; i++; j = 0; speed = 500; }

    setTimeout(type, speed);
}
type();

// =======================
// Loader & Dark Mode on Load
// =======================
function applyDarkModeToCards() {
    document.querySelectorAll('.point-card').forEach(card => {
        if(document.body.classList.contains('dark')) card.classList.add('dark');
        else card.classList.remove('dark');
    });
}

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";

    const theme = localStorage.getItem("theme");
    if (theme === "dark") document.body.classList.add("dark");
    applyDarkModeToCards();
});

// =======================
// Scroll Reveal (FIXED)
// =======================
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active-reveal");
        } else {
            el.classList.remove("active-reveal");
        }
    });
}

// يشتغل أول ما الصفحة تفتح
window.addEventListener("load", revealOnScroll);

// يشتغل مع السكروول
window.addEventListener("scroll", revealOnScroll);
// =======================
// Scroll Top Button
// =======================
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
    if (!scrollTopBtn) return;
    scrollTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// =======================
// Translation Toggle
// =======================
// =======================
// FULL PAGE TRANSLATION (FINAL)
// =======================
const translateBtn = document.getElementById("translateBtn");
let isArabic = false;

// 🔥 كل الترجمة هنا
const translations = {
    "Home": "الرئيسية",
    "About": "من نحن",
    "Features": "المميزات",
    "Points": "نقاط إعادة التدوير",
    "Contact": "اتصل بنا",

    "Recycle Smarter with": "أعد التدوير بذكاء مع",
    "Your guide to smarter recycling": "دليلك لإعادة التدوير الذكية",

    "Find Nearby Points": "اعثر على النقاط القريبة",
    "Learn More": "اعرف أكثر",
    "Find Locations": "البحث عن المواقع",

    "Locate nearest recycling points easily.": "حدد أقرب نقاط إعادة تدوير بسهولة.",
    "Smart Filter": "تصفية ذكية",
    "Filter waste types quickly.": "صفّ أنواع النفايات بسرعة.",

    "Rewards": "المكافآت",
    "Earn points for recycling.": "اكسب نقاطًا لإعادة التدوير.",

    "How It Works": "كيف تعمل",
    "Select Waste": "اختر النفايات",
    "Find Location": "ابحث عن الموقع",
    "Recycle": "أعد التدوير",

    "Start Recycling Today": "ابدأ إعادة التدوير اليوم",
    "Get Started": "ابدأ الآن",

    "About Eco-Scan": "عن Eco-Scan",
    "Smart recycling solution for a better future 🌱": "حل ذكي لإعادة التدوير لمستقبل أفضل 🌱",

    "Our Vision": "رؤيتنا",
    "Our Mission": "مهمتنا",

    "Creating a cleaner and smarter environment through technology.": "إنشاء بيئة أنظف وأذكى باستخدام التكنولوجيا",
    "Help people recycle waste easily using smart tools.": "مساعدة الناس على إعادة التدوير بسهولة باستخدام أدوات ذكية",

    "Problem & Solution": "المشكلة والحل",
    "The Problem": "المشكلة",
    "The Solution": "الحل",

    "Eco-Scan is not just a map. It’s a smart solution focused on recycling only, helping users take real action toward a cleaner environment.": "Eco-Scan ليس مجرد خريطة، بل هو حل ذكي يركز على إعادة التدوير فقط ويساعد المستخدمين على اتخاذ خطوات حقيقية نحو بيئة أنظف.",
    // 🔥 الجمل اللي كانت ناقصة (تمت إضافتها)
    "People don’t know how or where to dispose of waste properly, leading to pollution.": "الناس لا يعرفون كيف أو أين يتخلصون من النفايات بشكل صحيح مما يؤدي إلى التلوث.",
    "People don’t know how or where to dispose of waste properly.": "الناس لا يعرفون كيف أو أين يتخلصون من النفايات بشكل صحيح.",
    "Eco-Scan helps users find the nearest recycling points easily.": "يساعد Eco-Scan المستخدمين في العثور على أقرب نقاط إعادة التدوير بسهولة.",

    "Our Team": "فريقنا",
    "Why Eco-Scan?": "لماذا Eco-Scan؟",

    "Frontend": "فرونت إند",
    "Backend Developer": "مطور باك إند",
    "JavaScript Developer": "مطور جافاسكريبت",
    "UI/UX Designer": "مصمم واجهات",

    "© 2026 Eco-Scan": "© 2026 إيكو سكان"
};

// =======================
// TRANSLATE FUNCTION
// =======================
function translatePage(toArabic = true) {
    const elements = document.querySelectorAll("body *");

    elements.forEach(el => {
        if (el.children.length === 0 && el.textContent.trim() !== "") {
            let text = el.textContent.trim();

            if (toArabic) {
                if (!el.getAttribute("data-original")) {
                    el.setAttribute("data-original", text);
                }

                el.textContent = translations[text] || text;
            } else {
                const original = el.getAttribute("data-original");
                if (original) el.textContent = original;
            }
        }
    });

    // اتجاه الصفحة
    document.documentElement.dir = toArabic ? "rtl" : "ltr";
    document.documentElement.lang = toArabic ? "ar" : "en";
}

// =======================
// BUTTON CLICK
// =======================
if (translateBtn) {
    translateBtn.addEventListener("click", () => {
        isArabic = !isArabic;
        translatePage(isArabic);
    });
}

// =======================
// Cards Data + Rendering
// =======================
const cardData = [
    { name: "Green Center", type: "electronics", accepts: "Electronics, Batteries", distance: "2.3 km", img: "https://source.unsplash.com/400x250/?electronics,recycling" },
    { name: "Eco Station", type: "plastic", accepts: "Plastic, Paper", distance: "1.5 km", img: "https://source.unsplash.com/400x250/?plastic,recycling" },
    { name: "Recycle Hub", type: "glass", accepts: "Glass, Metal", distance: "3.1 km", img: "https://source.unsplash.com/400x250/?glass,recycling" },
    { name: "Tech Recycle", type: "electronics", accepts: "Electronics, Gadgets", distance: "2.7 km", img: "https://source.unsplash.com/400x250/?electronics,trash" },
    { name: "Plastic Point", type: "plastic", accepts: "Plastic Only", distance: "1.9 km", img: "https://source.unsplash.com/400x250/?plastic,trash" },
    { name: "Paper Depot", type: "paper", accepts: "Paper, Cardboard", distance: "2.0 km", img: "https://source.unsplash.com/400x250/?paper,recycling" },
    { name: "Glass Garden", type: "glass", accepts: "Glass Bottles", distance: "3.5 km", img: "https://source.unsplash.com/400x250/?glass,bottles" },
    { name: "Battery Stop", type: "electronics", accepts: "Batteries Only", distance: "2.6 km", img: "https://source.unsplash.com/400x250/?battery,recycling" },
    { name: "Eco Recycling", type: "paper", accepts: "Paper & Plastic", distance: "2.8 km", img: "https://source.unsplash.com/400x250/?recycle,bin" }
];

const pointsContainer = document.getElementById('pointsContainer');
cardData.forEach(card => {
    const col = document.createElement('div');
    col.className = 'col-md-4 point-item';
    col.setAttribute('data-type', card.type);
    col.innerHTML = `
        <div class="point-card card h-100 shadow-sm">
          <img src="${card.img}" class="card-img-top" alt="${card.name}">
          <div class="card-body text-center">
            <h5 class="card-title">${card.name}</h5>
            <p class="card-text">Accepts: ${card.accepts}</p>
            <span>📍 ${card.distance}</span>
            <button class="btn btn-success mt-3 w-100 view-details" 
                    data-name="${card.name}" 
                    data-img="${card.img}" 
                    data-accepts="${card.accepts}" 
                    data-distance="${card.distance}">
              View Details
            </button>
          </div>
        </div>`;
    pointsContainer.appendChild(col);
});

// =======================
// Filter functionality
// =======================
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const type = btn.getAttribute('data-type');
        document.querySelectorAll('.point-item').forEach(point => {
            point.style.display = (type === 'all' || point.getAttribute('data-type') === type) ? 'block' : 'none';
            if (point.style.display === 'block') point.classList.add('active-reveal');
        });
    });
});

// =======================
// Map
// =======================
const map = L.map('map').setView([31.2001, 29.9187], 12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

cardData.forEach(c => {
    L.marker([31.2001 + Math.random() * 0.05, 29.9187 + Math.random() * 0.05])
        .addTo(map)
        .bindPopup(`<b>${c.name}</b>`);
});

// =======================
// View Details Modal
// =======================
const modal = new bootstrap.Modal(document.getElementById('detailsModal'));
document.addEventListener('click', e => {
    if (e.target && e.target.classList.contains('view-details')) {
        const btn = e.target;
        document.getElementById('modalTitle').innerText = btn.dataset.name;
        document.getElementById('modalImg').src = btn.dataset.img;
        document.getElementById('modalAccepts').innerText = "Accepts: " + btn.dataset.accepts;
        document.getElementById('modalDistance').innerText = "Distance: " + btn.dataset.distance;
        modal.show();
    }
});


// عند تحميل الصفحة
window.addEventListener("load", () => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") document.body.classList.add("dark");
    applyDarkModeToElements();
});

// عند الضغط على الداكن
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
        applyDarkModeToElements();
    });
}const darkModeToggle = document.getElementById('darkModeToggle');
if(darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
        applyDarkModeToCards(); // كاردز
        // Navbar
        const navbar = document.querySelector('.navbar');
        if(navbar) navbar.classList.toggle('dark');
    });
}