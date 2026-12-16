const painelAlvo = document.querySelector('#painel-interativo');
const seletorFundo = document.querySelector('#seletor-fundo');
const btnDestaque = document.querySelector('#btn-destaque');
const btnRestaurar = document.querySelector('#btn-restaurar');

const estiloInicial = {
    backgroundColor: '#FFFDF9',
    color: '#1B4332',
    fontSize: '16px'
};

function alterarFundoPainel() {
    if (painelAlvo && seletorFundo) {
        painelAlvo.style.backgroundColor = seletorFundo.value;
    }
}

function destacarPainel() {
    if (painelAlvo) {
        painelAlvo.style.color = '#E07A5F';
        painelAlvo.style.fontSize = '19px';
    }
}

function restaurarPainel() {
    if (painelAlvo && seletorFundo) {
        painelAlvo.style.backgroundColor = estiloInicial.backgroundColor;
        painelAlvo.style.color = estiloInicial.color;
        painelAlvo.style.fontSize = estiloInicial.fontSize;
        seletorFundo.value = estiloInicial.backgroundColor;
    }
}

if (seletorFundo) {
    seletorFundo.addEventListener('change', alterarFundoPainel);
}

if (btnDestaque) {
    btnDestaque.addEventListener('click', destacarPainel);
}

if (btnRestaurar) {
    btnRestaurar.addEventListener('click', restaurarPainel);
}

function selecionarPet(nomePet) {
    const selectPet = document.querySelector('#petEscolhido');
    const formularioSection = document.querySelector('#formulario-adocao');
    if (selectPet && formularioSection) {
        selectPet.value = nomePet;
        formularioSection.scrollIntoView({ behavior: 'smooth' });
    }
}

const botoesSelecionarPet = document.querySelectorAll('.btn-selecionar');
botoesSelecionarPet.forEach(function (botao) {
    botao.addEventListener('click', function () {
        const nomePet = botao.getAttribute('data-pet');
        selecionarPet(nomePet);
    });
});

const campoCpf = document.querySelector('#cpf');
if (campoCpf) {
    campoCpf.addEventListener('input', function (e) {
        let valor = e.target.value.replace(/\D/g, '');
        if (valor.length > 11) valor = valor.slice(0, 11);
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = valor;
    });
}

const formAdocao = document.querySelector('#formAdocao');
if (formAdocao) {
    formAdocao.addEventListener('submit', function (e) {
        e.preventDefault();

        const nome = document.querySelector('#nomeCompleto').value.trim();
        const idade = parseInt(document.querySelector('#idade').value, 10);
        const cpf = document.querySelector('#cpf').value.trim();
        const pet = document.querySelector('#petEscolhido').value;

        if (idade < 18) {
            alert('Você precisa ter 18 anos ou mais para solicitar uma adoção.');
            return;
        }

        const numeroWhatsApp = '5584981292262';
        const mensagem = `Olá, equipe *Cuidare*! 🐾\n\nGostaria de solicitar a adoção do(a) *${pet}* e agendar a minha avaliação presencial.\n\n*Meus dados:*\n• *Nome:* ${nome}\n• *Idade:* ${idade} anos\n• *CPF:* ${cpf}\n\nAguardo o retorno para combinarmos a conversa!`;

        const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
        window.open(url, '_blank');
    });
}
