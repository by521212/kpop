document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.navbar nav');

    // 點擊漢堡選單按鈕時切換選單的顯示/隱藏
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
    });

    // 點擊導航連結後收起選單 (在 RWD 模式下)
    const navLinks = document.querySelectorAll('.navbar nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                nav.classList.remove('active');
            }
        });
    });
});