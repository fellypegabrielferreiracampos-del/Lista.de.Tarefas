let tarefas = [];
let filtroAtual = "todas";
  let lista = document.getElementById("lista-tarefas");
  console.log(lista);
function adicionarTarefa() {
  const campo = document.getElementById("campo-tarefa");
  const texto = campo.value.trim();

  if (texto === "") return;

  tarefas.push({ texto: texto, concluida: false });
  campo.value = "";
  console.log(tarefas);
  mostrarTarefas();
}

function alternarConclusao(indice) {
  tarefas[indice].concluida = !tarefas[indice].concluida;
  mostrarTarefas();
}

function editarTarefa(indice) {
  const novoTexto = prompt("Edite sua tarefa:", tarefas[indice].texto);
  if (novoTexto !== null && novoTexto.trim() !== "") {
    tarefas[indice].texto = novoTexto.trim();
    mostrarTarefas();
  }
}

function excluirTarefa(indice) {
  tarefas.splice(indice, 1);
  mostrarTarefas();
}

function limparConcluidas() {
  tarefas = tarefas.filter((tarefa) => !tarefa.concluida);
  mostrarTarefas();
}

function mudarFiltro(filtro) {
  filtroAtual = filtro;
  mostrarTarefas();
}

function mostrarTarefas() {

  console.log(lista, "kkk");
  lista.innerHTML = "";

  tarefas.forEach((tarefa, indice) => {
    if (filtroAtual === "pendentes" && tarefa.concluida) return;
    if (filtroAtual === "concluidas" && !tarefa.concluida) return;

    const li = document.createElement("li");
    if (tarefa.concluida) li.classList.add("concluida");

    li.innerHTML = `
      <div>
        <input type="checkbox" ${tarefa.concluida ? "checked" : ""} onchange="alternarConclusao(${indice})">
        <span>${tarefa.texto}</span>
      </div>
      <div>
        <button onclick="editarTarefa(${indice})">Editar</button>
        <button onclick="excluirTarefa(${indice})">Excluir</button>
      </div>
    `;

    lista.appendChild(li);
  });

  const pendentes = tarefas.filter((t) => !t.concluida).length;
  document.getElementById("contador").textContent = `${pendentes} pendente(s)`;
}

mostrarTarefas();