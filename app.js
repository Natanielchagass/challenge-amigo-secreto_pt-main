//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let listaDeAmigos = [];

function adicionarAmigo() {
    const nomeAmigo = document.getElementById('amigo').value.trim(); 

    if (nomeAmigo === "") {
        alert("Por favor, digite o nome de um amigo para adicioná-lo.");
        return; 
    }
   
    listaDeAmigos.push(nomeAmigo);

    document.getElementById('amigo').value = '';

    exibirListaDeAmigos();
}

function exibirListaDeAmigos() {
    const listaAmigosUl = document.getElementById('listaAmigos');
    listaAmigosUl.innerHTML = ''; 

   
    listaDeAmigos.forEach(amigo => {
        const listItem = document.createElement('li');
        listItem.textContent = amigo;
        listaAmigosUl.appendChild(listItem);
    });
}

function sortearAmigo() {
    const resultadoDiv = document.getElementById('resultado');

    if (listaDeAmigos.length < 2) {
        alert("É necessário ter no mínimo 2 amigos na lista para fazer o sorteio.");
        return; 
    }
  
    const indiceSorteado = Math.floor(Math.random() * listaDeAmigos.length);
    const amigoSorteado = listaDeAmigos[indiceSorteado];

    resultadoDiv.textContent = `O amigo sorteado é: ${amigoSorteado}!`;
}