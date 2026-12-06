const botaoNovoCliente = document.getElementById("novoCliente");
const modalCliente = document.getElementById("modalCliente");
const fecharModal = document.getElementById("fecharModal");
const formCliente = document.getElementById("formCliente");
const listaClientes = document.getElementById("listaClientes");

// CARREGAR CLIENTES SALVOS

let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

// ABRIR E FECHAR MODAL

botaoNovoCliente.addEventListener("click", () => {
  modalCliente.style.display = "flex";
});

fecharModal.addEventListener("click", () => {
  modalCliente.style.display = "none";
});

// SALVAR CLIENTES

formCliente.addEventListener("submit", (event) => {
  event.preventDefault();

  clientes.push({
    id: Date.now(),
    nome: document.getElementById("nomeCliente").value.trim(),
    telefone: document.getElementById("telefoneCliente").value.trim(),
    email: document.getElementById("emailCliente").value.trim(),
  });

  localStorage.setItem("clientes", JSON.stringify(clientes));
  renderizarClientes();

  formCliente.reset();
  modalCliente.style.display = "none";
});

// MOSTRAR CLIENTES NA TABELA

function renderizarClientes() {
  listaClientes.innerHTML = "";
  document.getElementById("totalClientes").textContent = clientes.length;

  clientes.forEach((cliente) => {
    const linha = document.createElement("tr");

    [cliente.nome, cliente.telefone, cliente.email].forEach((valor) => {
      const coluna = document.createElement("td");
      coluna.textContent = valor;
      linha.appendChild(coluna);
    });

    const colunaAcao = document.createElement("td");
    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.classList.add("btn-excluir");
    botaoExcluir.addEventListener("click", () => excluirCliente(cliente.id));

    colunaAcao.appendChild(botaoExcluir);
    linha.appendChild(colunaAcao);
    listaClientes.appendChild(linha);
  });
}

// EXCLUIR CLIENTE

function excluirCliente(id) {
  // "equipamentos" vem do arquivo equipamentos.js
  if (equipamentos.some((e) => e.clienteId === id)) {
    alert("Este cliente tem equipamentos. Exclua-os primeiro.");
    return;
  }

  if (!confirm("Tem certeza que deseja excluir este cliente?")) return;

  clientes = clientes.filter((cliente) => cliente.id !== id);
  localStorage.setItem("clientes", JSON.stringify(clientes));
  renderizarClientes();
}

// CARREGAR LISTA AO ABRIR O SISTEMA

renderizarClientes();
