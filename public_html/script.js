document.addEventListener('DOMContentLoaded', function() {
    // Мобильное меню
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        this.querySelector('i').classList.toggle('fa-times');
    });
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            nav.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('fa-times');
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Фиксация шапки при скролле
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Анимация навыков
    const skills = document.querySelectorAll('.skill-per');
    window.addEventListener('scroll', function() {
        if (isElementInViewport(document.querySelector('.skills'))) {
            skills.forEach(skill => {
                const per = skill.getAttribute('per');
                skill.style.width = per + '%';
            });
        }
    });
    
    // Слайдер отзывов
    const reviews = document.querySelectorAll('.review');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentReview = 0;
    
    function showReview(index) {
        reviews.forEach(review => review.classList.remove('active'));
        reviews[index].classList.add('active');
    }
    
    prevBtn.addEventListener('click', function() {
        currentReview = (currentReview - 1 + reviews.length) % reviews.length;
        showReview(currentReview);
    });
    
    nextBtn.addEventListener('click', function() {
        currentReview = (currentReview + 1) % reviews.length;
        showReview(currentReview);
    });
    
    // Автоматическая смена отзывов
    setInterval(function() {
        currentReview = (currentReview + 1) % reviews.length;
        showReview(currentReview);
    }, 5000);
    
    // Проверка видимости элемента
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom >= 0
        );
    }
    
    // Установка текущего года в футере
    document.getElementById('current-year').textContent = new Date().getFullYear();
});