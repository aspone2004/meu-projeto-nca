// Selecionando elementos da página
const inputNome = document.getElementById('nome-participante');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaParticipantes = document.getElementById('lista-participantes');
const btnSortear = document.getElementById('btn-sortear');
const resultadoDiv = document.getElementById('resultado');

// Array para guardar os nomes
let participantes = [];

// Função para mostrar os nomes na tela
function mostrarNomes() {
    // Limpa a lista na página
    listaParticipantes.innerHTML = '';

    // Percorre o array de participantes
    participantes.forEach(nome => {
        const novoItem = document.createElement('li');
        novoItem.textContent = nome;
        listaParticipantes.appendChild(novoItem);
    });
}

// Função para adicionar nomes
function adicionarNome() {
    const nome = inputNome.value.trim();

    // Verifica se o nome não está vazio
    if (nome === '') {
        alert('Por favor, digite um nome válido!');
        return;
    }

    // Verifica se o nome já existe na lista
    if (participantes.includes(nome)) {
        alert('Este nome já está na lista!');
        return;
    }

    // Adiciona o nome ao array de participantes
    participantes.push(nome);
    
    // Limpa o input para o próximo nome
    inputNome.value = '';
    
    // Mostra a lista atualizada de nomes na tela
    mostrarNomes();
}

// Função para embaralhar um array (algoritmo Fisher-Yates)
function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Função principal do sorteio
function sortear() {
    // Verificar se há participantes suficientes
    if (participantes.length < 2) {
        alert('É necessário ter pelo menos 2 participantes para realizar o sorteio!');
        return;
    }

    // Desabilitar o botão durante a animação
    btnSortear.disabled = true;

    // Limpar resultados anteriores
    resultadoDiv.innerHTML = '';

    // Criar efeito de "embaralhamento"
    let contador = 0;
    const maxIteracoes = 10;
    const intervalo = setInterval(() => {
        const listaTemp = [...participantes];
        embaralhar(listaTemp);
        
        // Mostrar embaralhamento temporário
        resultadoDiv.innerHTML = '';
        listaTemp.forEach(nome => {
            const p = document.createElement('p');
            p.textContent = `${nome} ↔️ ???`;
            resultadoDiv.appendChild(p);
        });

        contador++;
        if (contador >= maxIteracoes) {
            clearInterval(intervalo);
            
            // Embaralhar a lista final
            const listaEmbaralhada = [...participantes];
            embaralhar(listaEmbaralhada);

            // Criar os pares para o sorteio
            const pares = [];
            for (let i = 0; i < listaEmbaralhada.length; i++) {
                const quemTira = listaEmbaralhada[i];
                const quemFoiTirado = listaEmbaralhada[(i + 1) % listaEmbaralhada.length];
                pares.push({ quemTira, quemFoiTirado });
            }

            // Mostrar os resultados finais
            setTimeout(() => {
                mostrarResultado(pares);
                btnSortear.disabled = false;
            }, 300);
        }
    }, 100);
}

// Função para exibir os resultados
function mostrarResultado(pares) {
    // Limpar a div de resultado
    resultadoDiv.innerHTML = '';

    // Adicionar cada par ao resultado
    pares.forEach(par => {
        const paragrafo = document.createElement('p');
        paragrafo.textContent = `${par.quemTira} tirou ${par.quemFoiTirado}`;
        resultadoDiv.appendChild(paragrafo);
    });
}

// Adicionar eventos aos botões
btnAdicionar.addEventListener('click', adicionarNome);
btnSortear.addEventListener('click', sortear);

// Adicionar evento de tecla Enter no input
inputNome.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        adicionarNome();
    }
});