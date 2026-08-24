// Lógica de filtragem dos veículos por categoria
const filterButtons = document.querySelectorAll('.filter-btn');
const carCards = document.querySelectorAll('.car-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remover classe active de todos e adicionar no clicado
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        carCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Lógica Modelos_detalhes
// Alterar Imagem Principal ao Clicar nas Miniaturas
function changeImage(src) {
    document.getElementById('featured-img').src = src;
    
    // Atualizar classe ativa nas miniaturas
    const thumbs = document.querySelectorAll('.thumb');
    thumbs.forEach(thumb => {
        thumb.classList.remove('active');
        if(thumb.src === src) {
            thumb.classList.add('active');
        }
    });
}

// Lógica de Abertura e Fechamento do Modal
const modal = document.getElementById('action-modal');

function openModal(type) {
    const title = document.getElementById('modal-title');
    const desc = document.getElementById('modal-desc');

    if (type === 'buy') {
        title.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> Solicitar BMW M4';
        desc.innerText = 'Preencha os dados abaixo para receber a proposta de compra oficial.';
    } else {
        title.innerHTML = '<i class="fa-solid fa-calendar-check"></i> Agendar Test-Drive';
        desc.innerText = 'Escolha a melhor data para experimentar este modelo presencialmente.';
    }

    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

// Fechar modal ao clicar fora do conteúdo
window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
};

//Lógica de Financiamento

/* ==========================================
   3. LÓGICA DO SIMULADOR DE FINANCIAMENTO
   ========================================== */
const priceInput = document.getElementById('vehicle-price');
const downInput = document.getElementById('down-payment');
const termSelect = document.getElementById('loan-term');

if (priceInput && downInput && termSelect) {
    function calculateLoan() {
        const price = parseFloat(priceInput.value) || 0;
        const down = parseFloat(downInput.value) || 0;
        const months = parseInt(termSelect.value) || 12;

        let financed = price - down;
        if (financed < 0) financed = 0;

        // Taxa estimada de juro (1.2% a.m.)
        const interestRate = 0.012; 
        let monthly = 0;

        if (financed > 0) {
            monthly = (financed * (interestRate * Math.pow(1 + interestRate, months))) / (Math.pow(1 + interestRate, months) - 1);
        }

        // Formatação em Kwanzas
        document.getElementById('res-financed').innerText = 'KZ ' + financed.toLocaleString('pt-AO');
        document.getElementById('res-monthly').innerText = 'KZ ' + Math.round(monthly).toLocaleString('pt-AO');
    }

    priceInput.addEventListener('input', calculateLoan);
    downInput.addEventListener('input', calculateLoan);
    termSelect.addEventListener('change', calculateLoan);
    
    // Executa o cálculo inicial
    calculateLoan();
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