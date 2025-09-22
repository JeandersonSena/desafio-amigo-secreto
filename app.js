// app.js

// Array para armazenar a lista de amigos.
let amigos = [];

// Função para adicionar um amigo à lista.
function adicionarAmigo() {
    // Pega o elemento do input e a lista de amigos do HTML.
    const inputAmigo = document.getElementById('amigo');
    const listaAmigos = document.getElementById('listaAmigos');

    // Pega o nome digitado e remove espaços em branco extras.
    const nomeAmigo = inputAmigo.value.trim();

    // Validação 1: Verifica se o campo não está vazio.
    if (nomeAmigo === '') {
        alert('Por favor, digite o nome do amigo!');
        return; // Para a execução da função.
    }

    // Validação 2: Verifica se o nome já foi adicionado (case-insensitive).
    if (amigos.map(amigo => amigo.toLowerCase()).includes(nomeAmigo.toLowerCase())) {
        alert('Este nome já foi adicionado. Por favor, digite um nome diferente.');
        inputAmigo.value = ''; // Limpa o campo
        return;
    }

    // Adiciona o nome ao array de amigos.
    amigos.push(nomeAmigo);

    // Atualiza a lista exibida na tela.
    // Se a lista estiver vazia, adiciona o primeiro nome.
    if (listaAmigos.textContent === '') {
        listaAmigos.textContent = nomeAmigo;
    } else {
        // Se já houver nomes, adiciona com uma vírgula.
        listaAmigos.textContent += `, ${nomeAmigo}`;
    }

    // Limpa o campo de input e coloca o foco nele novamente para facilitar a digitação.
    inputAmigo.value = '';
    inputAmigo.focus();
}

// Função para embaralhar um array (Algoritmo de Fisher-Yates).
// Essencial para garantir um sorteio justo e aleatório.
function embaralharArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        // Escolhe um índice aleatório antes do elemento atual.
        const j = Math.floor(Math.random() * (i + 1));
        // Troca os elementos de lugar.
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Função principal para realizar o sorteio.
function sortearAmigo() {
    // Validação: Verifica se há pessoas suficientes para o sorteio.
    // Um bom amigo secreto precisa de pelo menos 4 pessoas para ser divertido.
    if (amigos.length < 4) {
        alert('Adicione pelo menos 4 amigos para realizar o sorteio!');
        return;
    }

    // Embaralha a lista de amigos.
    embaralharArray(amigos);

    // Pega o elemento da lista de resultados do HTML.
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = ''; // Limpa resultados anteriores.

    // Cria os pares do amigo secreto.
    // O primeiro da lista tira o segundo, o segundo tira o terceiro, e assim por diante...
    // O último da lista tira o primeiro, fechando o ciclo.
    for (let i = 0; i < amigos.length; i++) {
        let amigoSecreto;

        // Verifica se é o último elemento da lista.
        if (i === amigos.length - 1) {
            amigoSecreto = amigos[0]; // O último tira o primeiro.
        } else {
            amigoSecreto = amigos[i + 1]; // O atual tira o próximo.
        }

        // Cria um elemento de lista (<li>) para exibir o resultado.
        const itemResultado = document.createElement('li');
        itemResultado.textContent = `${amigos[i]} → ${amigoSecreto}`;

        // Adiciona o resultado na lista da tela.
        resultado.appendChild(itemResultado);
    }
}