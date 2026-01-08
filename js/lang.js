let currentLang = localStorage.getItem('language') || 'vi';

const translations = {};

async function loadTranslations() {
    try {
        const response = await fetch('../js/translations.json');
        const data = await response.json();
        Object.assign(translations, data);
        applyLanguage(currentLang);
    } catch (err) {
        console.error('Không tải được file dịch:', err);
    }
}

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);

    // Dịch text
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Dịch placeholder riêng
    document.querySelectorAll('[data-key-placeholder]').forEach(el => {
        const key = el.getAttribute('data-key-placeholder');
        if (translations[lang] && translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    // Cập nhật cờ active
    document.querySelectorAll('.lang-icon').forEach(icon => {
        icon.classList.toggle('active', icon.getAttribute('data-lang') === lang);
    });
}

// Sự kiện click cờ
document.querySelectorAll('.lang-icon').forEach(icon => {
    icon.addEventListener('click', () => {
        const lang = icon.getAttribute('data-lang');
        if (lang !== currentLang) {
            applyLanguage(lang);
        }
    });
});

// Load khi trang sẵn sàng
document.addEventListener('DOMContentLoaded', loadTranslations);