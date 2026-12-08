const modalOrdem = document.getElementById("modalOrdem");
const formOrdem = document.getElementById("formOrdem");
const listaOrdens = document.getElementById("listaOrdens");
const selectEquipamento = document.getElementById("equipamentoOrdem");

const STATUS = ["Aberta", "Em análise", "Em reparo", "Pronta", "Entregue"];

let ordens = JSON.parse(localStorage.getItem("ordens")) || [];

// ABRIR E FECHAR MODAL

document.getElementById("novaOrdem").addEventListener("click", () => {
  if (equipamentos.length === 0) {
    alert("Cadastre um equipamento primeiro.");
    return;
  }

  selectEquipamento.innerHTML = "";
  equipamentos.forEach((item) => {
    const dono = clientes.find((cliente) => cliente.id === item.clienteId);
    const texto = `${dono ? dono.nome : "-"} - ${item.tipo} ${item.modelo}`;
    selectEquipamento.add(new Option(texto, item.id));
  });

  modalOrdem.style.display = "flex";
});

document.getElementById("fecharOrdem").addEventListener("click", () => {
  modalOrdem.style.display = "none";
});

// SALVAR ORDEM

formOrdem.addEventListener("submit", (event) => {
  event.preventDefault();

  const proximoNumero =
    ordens.reduce((max, o) => Math.max(max, o.numero), 0) + 1;

  ordens.push({
    id: Date.now(),
    numero: proximoNumero,
    equipamentoId: Number(selectEquipamento.value),
    valor: Number(document.getElementById("valorOrdem").value) || 0,
    status: "Aberta",
  });

  salvarOrdens();
  formOrdem.reset();
  modalOrdem.style.display = "none";
});

function salvarOrdens() {
  localStorage.setItem("ordens", JSON.stringify(ordens));
  renderizarOrdens();
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// MOSTRAR ORDENS NA TABELA

function renderizarOrdens() {
  listaOrdens.innerHTML = "";

  const abertas = ordens.filter((o) => o.status !== "Entregue").length;
  const faturamento = ordens
    .filter((o) => o.status === "Entregue")
    .reduce((soma, o) => soma + o.valor, 0);

  document.getElementById("totalAbertas").textContent = abertas;
  document.getElementById("faturamento").textContent =
    formatarMoeda(faturamento);

  ordens.forEach((ordem) => {
    const item = equipamentos.find((e) => e.id === ordem.equipamentoId);
    const dono = item ? clientes.find((c) => c.id === item.clienteId) : null;
    const linha = document.createElement("tr");

    [
      "#" + ordem.numero,
      dono ? dono.nome : "-",
      item ? `${item.tipo} ${item.modelo}` : "-",
    ].forEach((valor) => {
      const coluna = document.createElement("td");
      coluna.textContent = valor;
      linha.appendChild(coluna);
    });

    // Status (lista para mudar)
    const colunaStatus = document.createElement("td");
    const seletor = document.createElement("select");
    seletor.classList.add("status-select");
    STATUS.forEach((s) => seletor.add(new Option(s, s)));
    seletor.value = ordem.status;
    seletor.addEventListener("change", () => {
      ordem.status = seletor.value;
      salvarOrdens();
    });
    colunaStatus.appendChild(seletor);
    linha.appendChild(colunaStatus);

    const colunaValor = document.createElement("td");
    colunaValor.textContent = formatarMoeda(ordem.valor);
    linha.appendChild(colunaValor);

    const colunaAcao = document.createElement("td");
    const botao = document.createElement("button");
    botao.textContent = "Excluir";
    botao.classList.add("btn-excluir");
    botao.addEventListener("click", () => {
      if (!confirm("Excluir esta ordem de serviço?")) return;
      ordens = ordens.filter((o) => o.id !== ordem.id);
      salvarOrdens();
    });
    colunaAcao.appendChild(botao);
    linha.appendChild(colunaAcao);

    listaOrdens.appendChild(linha);
  });
}

renderizarOrdens();
