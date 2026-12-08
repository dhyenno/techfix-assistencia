const modalEquipamento = document.getElementById("modalEquipamento");
const formEquipamento = document.getElementById("formEquipamento");
const listaEquipamentos = document.getElementById("listaEquipamentos");
const selectCliente = document.getElementById("clienteEquipamento");

let equipamentos = JSON.parse(localStorage.getItem("equipamentos")) || [];

// ABRIR E FECHAR MODAL

document.getElementById("novoEquipamento").addEventListener("click", () => {
  if (clientes.length === 0) {
    alert("Cadastre um cliente primeiro.");
    return;
  }

  selectCliente.innerHTML = "";
  clientes.forEach((cliente) => {
    selectCliente.add(new Option(cliente.nome, cliente.id));
  });

  modalEquipamento.style.display = "flex";
});

document.getElementById("fecharEquipamento").addEventListener("click", () => {
  modalEquipamento.style.display = "none";
});

// SALVAR EQUIPAMENTO

formEquipamento.addEventListener("submit", (event) => {
  event.preventDefault();

  equipamentos.push({
    id: Date.now(),
    clienteId: Number(selectCliente.value),
    tipo: document.getElementById("tipoEquipamento").value.trim(),
    modelo: document.getElementById("modeloEquipamento").value.trim(),
    defeito: document.getElementById("defeitoEquipamento").value.trim(),
  });

  salvarEquipamentos();
  formEquipamento.reset();
  modalEquipamento.style.display = "none";
});

function salvarEquipamentos() {
  localStorage.setItem("equipamentos", JSON.stringify(equipamentos));
  renderizarEquipamentos();
}

// MOSTRAR EQUIPAMENTOS NA TABELA

function renderizarEquipamentos() {
  listaEquipamentos.innerHTML = "";
  document.getElementById("totalEquipamentos").textContent =
    equipamentos.length;

  equipamentos.forEach((item) => {
    const dono = clientes.find((cliente) => cliente.id === item.clienteId);
    const linha = document.createElement("tr");

    [dono ? dono.nome : "-", item.tipo, item.modelo, item.defeito].forEach(
      (valor) => {
        const coluna = document.createElement("td");
        coluna.textContent = valor;
        linha.appendChild(coluna);
      },
    );

    const colunaAcao = document.createElement("td");
    const botao = document.createElement("button");
    botao.textContent = "Excluir";
    botao.classList.add("btn-excluir");
    botao.addEventListener("click", () => {
      // "ordens" vem do arquivo ordens.js
      if (ordens.some((o) => o.equipamentoId === item.id)) {
        alert("Este equipamento tem ordens de serviço. Exclua-as primeiro.");
        return;
      }

      if (!confirm("Excluir este equipamento?")) return;
      equipamentos = equipamentos.filter((e) => e.id !== item.id);
      salvarEquipamentos();
    });

    colunaAcao.appendChild(botao);
    linha.appendChild(colunaAcao);
    listaEquipamentos.appendChild(linha);
  });
}

renderizarEquipamentos();
