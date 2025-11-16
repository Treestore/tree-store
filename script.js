// Tuyết rơi
const snowContainer = document.getElementById('snow-container');
const snowCount = 180;

for (let i = 0; i < snowCount; i++) {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.innerHTML = ['❄', '❅', '❆'][Math.floor(Math.random() * 3)];
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = Math.random() * 5 + 5 + 's';
    snowflake.style.animationDelay = Math.random() * 5 + 's';
    snowflake.style.opacity = Math.random() * 0.7 + 0.3;
    snowflake.style.fontSize = Math.random() * 15 + 10 + 'px';
    snowContainer.appendChild(snowflake);
}

// Scroll mượt
function scrollToSection(selector) {
    document.querySelector(selector).scrollIntoView({ behavior: 'smooth' });
}

// Animation khi scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
});