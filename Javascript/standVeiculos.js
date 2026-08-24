//Lógica das imagens em carrossel
var nextBtn = document.querySelector('.next'),
    prevBtn = document.querySelector('.prev'),
    carrosel = document.querySelector('.carrosel'),
    list = document.querySelector('.list');

let timeAutoNext = 10000;
let runNextAuto = setTimeout(() => {
    nextBtn.click();
}, timeAutoNext);

nextBtn.onclick = function() {
    showSlider('next');
};

prevBtn.onclick = function() {
    showSlider('prev');
};

function showSlider(type) {
    let sliderItemDom = list.querySelectorAll('.carrosel .list .item');
    
    if (type === 'next') {
        list.appendChild(sliderItemDom[0]);
        carrosel.classList.add('next');
    } else {
        list.prepend(sliderItemDom[sliderItemDom.length - 1]);
        carrosel.classList.add('prev');
    }

    // Reset da animação de tempo e do temporizador automático
    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => {
        nextBtn.click();
    }, timeAutoNext);
}

// Lógica do Menu Hambúrguer Mobile
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Alterna o ícone entre barra hambúrguer e 'X'
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Fecha o menu ao selecionar uma opção
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });
}