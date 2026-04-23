// JavaScript for the website about dangers of downloading from untrusted sources
document.addEventListener('DOMContentLoaded', function() {
    // Add click event to header to show a safety tip
    const header = document.querySelector('header');
    if (header) {
        header.style.cursor = 'pointer';
        header.title = 'انقر للحصول على نصيحة أمان';
        header.addEventListener('click', function() {
            alert('تذكر: دائمًا تحقق من مصدر الملفات قبل التحميل واستخدم برنامج antivirus محدث.');
        });
    }

    // Optional: Add a simple animation to list items on scroll
    const dangersList = document.querySelector('.dangers ul');
    const protectionList = document.querySelector('.protection ul');

    function animateOnScroll() {
        const items = document.querySelectorAll('li');
        items.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (itemTop < windowHeight - 50) {
                item.style.opacity = 1;
                item.style.transform = 'translateY(0)';
            }
        });
    }

    // Initial state for animation
    const items = document.querySelectorAll('li');
    items.forEach(item => {
        item.style.opacity = 0;
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Run on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
});