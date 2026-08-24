const userForm = document.getElementById('step-user-form');
const carForm = document.getElementById('step-car-form');

// Guarda dados do proprietário e avança a etapa
userForm.addEventListener('submit', (e) => {
    e.preventDefault();
    userForm.classList.remove('active');
    carForm.classList.add('active');
});

function prevStep() {
    carForm.classList.remove('active');
    userForm.classList.add('active');
}

// Submissão do Veículo
carForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const condition = document.getElementById('car-condition').value;

    const newCar = {
        brand: document.getElementById('car-brand').value,
        model: document.getElementById('car-model').value,
        price: document.getElementById('car-price').value,
        condition: condition,
        power: document.getElementById('car-power').value,
        transmission: document.getElementById('car-transmission').value,
        image: document.getElementById('car-image').value,
        owner: document.getElementById('user-name').value
    };

    // Recupera lista de carros ou cria nova
    let currentCars = JSON.parse(localStorage.getItem('user_cars')) || [];
    currentCars.push(newCar);
    localStorage.setItem('user_cars', JSON.stringify(currentCars));

    // Redirecionamento condicional
    if (condition === 'novo') {
        alert('Viatura cadastrada com sucesso! Redirecionando para a seção de Novos Modelos.');
        window.location.href = 'modelos/modelos.html';
    } else {
        alert('Viatura cadastrada com sucesso! Redirecionando para a seção de Seminovos.');
        window.location.href = 'seminovos/seminovos.html';
    }
});