document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-exemplo');
    const btnToggle = document.getElementById('btn-toggle');
    const btnBloqueado = document.getElementById('btn-bloqueado');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const metodo = form.getAttribute('method');

        console.log(`Simulando envio via: ${metodo}`);

        const dados = Object.fromEntries(formData.entries());

        const selectTechs = document.getElementById('campo-select');

        if (selectTechs) {
            const techsSelecionadas = Array.from(selectTechs.selectedOptions).map(o => o.value);

            Object.assign(dados, { techs: techsSelecionadas });
        }

        console.log('Dados capturados:', dados);
        alert(`Formulário enviado via ${metodo}! Veja os detalhes no console.`);
    });

    btnToggle.addEventListener('click', () => {
        if (btnBloqueado.disabled) {
            btnBloqueado.disabled = false;
            btnBloqueado.textContent = "Botão Habilitado!";
            btnToggle.textContent = "Desabilitar Botão";
        } else {
            btnBloqueado.disabled = true;
            btnBloqueado.textContent = "Botão Bloqueado";
            btnToggle.textContent = "Habilitar Próximo Botão";
        }
    });
});

document.querySelectorAll('.btn-evento').forEach(botao => {
    botao.addEventListener('click', (e) => {
        console.log(`Botão clicado: ${e.target.getAttribute('data-nome')}`);
    });
});

const inputDigitacao = document.getElementById('input-digitacao');
const resultadoDigitacao = document.getElementById('resultado-digitacao');

window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        document.body.classList.add('bg-vermelho');
        setTimeout(() => document.body.classList.remove('bg-vermelho'), 1000);
    }
});

inputDigitacao.addEventListener('keydown', () => {
    setTimeout(() => {
        resultadoDigitacao.textContent = inputDigitacao.value;
    }, 10);
});

const areaInterativa = document.getElementById('area-interativa');

areaInterativa.addEventListener('dblclick', (e) => {
    const ponto = document.createElement('div');
    ponto.className = 'ponto-clique';

    const rect = areaInterativa.getBoundingClientRect();
    ponto.style.left = `${e.clientX - rect.left - 4}px`;
    ponto.style.top = `${e.clientY - rect.top - 4}px`;

    areaInterativa.appendChild(ponto);
});

const rangeMouse = document.getElementById('range-mouse');
const caixaDinamica = document.getElementById('caixa-dinamica');

rangeMouse.addEventListener('input', () => {
    const valor = rangeMouse.value;
    caixaDinamica.style.width = `${valor}px`;
    caixaDinamica.style.height = `${valor}px`;
});

const bola = document.getElementById('bola-interativa');
bola.addEventListener('mouseover', () => bola.style.backgroundColor = 'red');
bola.addEventListener('mouseout', () => bola.style.backgroundColor = 'blue');

const statusScroll = document.getElementById('status-scroll');
const barraProgresso = document.getElementById('barra-progresso');
let ultimoScroll = 0;

window.addEventListener('scroll', () => {
    let atualScroll = window.scrollY;
    statusScroll.textContent = atualScroll > ultimoScroll ? "Rolando para baixo ↓" : "Rolando para cima ↑";
    ultimoScroll = atualScroll;

    const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
    const progresso = (atualScroll / alturaTotal) * 100;
    barraProgresso.style.width = `${progresso}%`;
});

window.addEventListener('scroll', () => {
    const alturaTotal = document.documentElement.scrollHeight;
    const alturaJanela = window.innerHeight;
    const posicaoAtual = window.scrollY;

    const alturaRolavel = alturaTotal - alturaJanela;

    const porcentagem = (posicaoAtual / alturaRolavel) * 100;

    const barra = document.getElementById('progresso-leitura');
    if (barra) {
        barra.style.width = porcentagem + "%";
    }

    const statusScroll = document.getElementById('status-scroll');
    if (statusScroll) {
        if (posicaoAtual > (this.ultimaPosicao || 0)) {
            statusScroll.textContent = "Rolando a página para baixo ↓";
        } else {
            statusScroll.textContent = "Rolando a página para cima ↑";
        }
    }
    this.ultimaPosicao = posicaoAtual;
});

document.addEventListener('DOMContentLoaded', () => {
    const statusDoc = document.getElementById('status-documento');
    statusDoc.textContent = "Documento Construído (Pronto)";
    console.log("O DOM está pronto!");
});

window.addEventListener('beforeunload', (event) => {

    event.preventDefault();

    return "";
});

const btnTemporizador = document.getElementById('btn-temporizador');
const textoColorido = document.getElementById('texto-colorido');

btnTemporizador.addEventListener('click', () => {
    btnTemporizador.disabled = true;
    btnTemporizador.textContent = "Aguarde 5 segundos...";

    setTimeout(() => {
        textoColorido.classList.add('texto-amarelo');
        textoColorido.textContent = "O texto agora está amarelo!";
        btnTemporizador.textContent = "Finalizado";
    }, 5000);
});