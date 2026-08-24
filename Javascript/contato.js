document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. INTERATIVIDADE DO CHATBOX
       ========================================== */
    const chatToggle = document.getElementById('chat-toggle');
    const chatClose = document.getElementById('chat-close');
    const chatWindow = document.getElementById('chat-window');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatBody = document.getElementById('chat-body');

    if (chatToggle && chatWindow) {
        // Abrir/Fechar janela do chat
        chatToggle.addEventListener('click', () => chatWindow.classList.toggle('active'));
        chatClose.addEventListener('click', () => chatWindow.classList.remove('active'));

        function sendMessage() {
            const text = chatInput.value.trim();
            if (text === '') return;

            // Criar mensagem do Utilizador
            const userMsg = document.createElement('div');
            userMsg.classList.add('chat-message', 'user');
            userMsg.innerText = text;
            chatBody.appendChild(userMsg);

            chatInput.value = '';
            chatBody.scrollTop = chatBody.scrollHeight;

            // Resposta Automática Inteligente
            setTimeout(() => {
                const botMsg = document.createElement('div');
                botMsg.classList.add('chat-message', 'bot');
                
                const lowerText = text.toLowerCase();
                if (lowerText.includes('preco') || lowerText.includes('preço') || lowerText.includes('valor') || lowerText.includes('kwanza')) {
                    botMsg.innerText = 'Os preços das nossas viaturas variam consoante o modelo. Pode consultar o catálogo na aba Modelos ou Seminovos.';
                } else if (lowerText.includes('financiamento') || lowerText.includes('credito') || lowerText.includes('banco')) {
                    botMsg.innerText = 'Oferecemos opções de financiamento até 60 meses. Pode realizar uma simulação na página Financiamento.';
                } else if (lowerText.includes('horario') || lowerText.includes('horário') || lowerText.includes('aberto')) {
                    botMsg.innerText = 'Estamos abertos de Segunda a Sexta das 08h às 18h, e aos Sábados das 09h às 13h.';
                } else {
                    botMsg.innerText = 'Obrigado pela mensagem! Um dos nossos consultores da Cruz Motors irá responder-lhe brevemente.';
                }

                chatBody.appendChild(botMsg);
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 1000);
        }

        chatSend.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    /* ==========================================
       2. ENVIO DO FORMULÁRIO DE MENSAGEM
       ========================================== */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('A sua mensagem foi enviada com sucesso! Entraremos em contacto brevemente.');
            contactForm.reset();
        });
    }

});