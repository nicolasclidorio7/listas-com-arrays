// Lista inicial: array que armazena os itens.
let lista = ["Maçã", "Banana", "Laranja"];

const itemInput = document.getElementById("itemInput");
const listOutput = document.getElementById("listOutput");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const searchResult = document.getElementById("searchResult");
const methodResult = document.getElementById("methodResult");

// Exibe os itens usando forEach().
function mostrarLista() {
  listOutput.innerHTML = "";

  lista.forEach((item, indice) => {
    const elemento = document.createElement("li");
    elemento.textContent = `${item} (posição ${indice})`;
    listOutput.appendChild(elemento);
  });

  emptyMessage.style.display = lista.length === 0 ? "block" : "none";
}

function obterNovoItem() {
  const item = itemInput.value.trim();
  if (item === "") {
    alert("Digite um item antes de continuar.");
    return null;
  }
  itemInput.value = "";
  itemInput.focus();
  return item;
}

// Adição com método nativo push().
document.getElementById("addMethodBtn").addEventListener("click", () => {
  const item = obterNovoItem();
  if (item !== null) {
    lista.push(item);
    mostrarLista();
  }
});

// Adição manual: aumenta o tamanho e grava no último índice.
document.getElementById("addManualBtn").addEventListener("click", () => {
  const item = obterNovoItem();
  if (item !== null) {
    lista[lista.length] = item;
    mostrarLista();
  }
});

// Remoção com pop().
document.getElementById("removeEndBtn").addEventListener("click", () => {
  if (lista.length === 0) return alert("A lista já está vazia.");
  const removido = lista.pop();
  mostrarLista();
  methodResult.textContent = `Elemento removido com pop(): ${removido}`;
});

// Remoção com shift().
document.getElementById("removeStartBtn").addEventListener("click", () => {
  if (lista.length === 0) return alert("A lista já está vazia.");
  const removido = lista.shift();
  mostrarLista();
  methodResult.textContent = `Elemento removido com shift(): ${removido}`;
});

// Remoção manual: desloca os elementos uma posição para a esquerda.
document.getElementById("removeManualBtn").addEventListener("click", () => {
  if (lista.length === 0) return alert("A lista já está vazia.");

  const removido = lista[lista.length - 1];
  lista.length = lista.length - 1;
  mostrarLista();
  methodResult.textContent = `Elemento removido manualmente: ${removido}`;
});

// Limpa todos os elementos.
document.getElementById("clearBtn").addEventListener("click", () => {
  lista = [];
  mostrarLista();
  methodResult.textContent = "A lista foi limpa.";
});

// Busca usando includes() e indexOf().
document.getElementById("searchBtn").addEventListener("click", () => {
  const termo = searchInput.value.trim();
  if (termo === "") {
    searchResult.textContent = "Digite um item para buscar.";
    return;
  }

  const existe = lista.includes(termo);
  const posicao = lista.indexOf(termo);

  searchResult.textContent = existe
    ? `O item "${termo}" foi encontrado na posição ${posicao}.`
    : `O item "${termo}" não está na lista.`;
});

// sort() altera a própria lista.
document.getElementById("sortBtn").addEventListener("click", () => {
  lista.sort((a, b) => a.localeCompare(b, "pt-BR"));
  mostrarLista();
  methodResult.textContent = "Lista ordenada em ordem alfabética usando sort().";
});

// reverse() inverte a ordem atual.
document.getElementById("reverseBtn").addEventListener("click", () => {
  lista.reverse();
  mostrarLista();
  methodResult.textContent = "Ordem da lista invertida usando reverse().";
});

// map() cria um novo array com os itens em letras maiúsculas.
document.getElementById("mapBtn").addEventListener("click", () => {
  const resultado = lista.map(item => item.toUpperCase());
  methodResult.textContent = resultado.length
    ? `Resultado de map(): ${resultado.join(", ")}`
    : "A lista está vazia.";
});

// filter() cria um novo array apenas com itens de mais de 3 letras.
document.getElementById("filterBtn").addEventListener("click", () => {
  const resultado = lista.filter(item => item.length > 3);
  methodResult.textContent = resultado.length
    ? `Resultado de filter(): ${resultado.join(", ")}`
    : "Nenhum item com mais de 3 letras (ou lista vazia).";
});

// Permite adicionar usando a tecla Enter.
itemInput.addEventListener("keydown", event => {
  if (event.key === "Enter") document.getElementById("addMethodBtn").click();
});

mostrarLista();
