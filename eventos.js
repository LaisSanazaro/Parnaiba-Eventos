const lista = document.getElementById("lista");
const inputNome = document.getElementById("name");

let eventos = [];

// Carregar CSV local (substituindo a API)
function carregarCSV(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const texto = e.target.result;
        const linhas = texto.trim().split("\n");
        eventos = linhas.map(linha => {
            const [nome, data, estilo, horario] = linha.split(",");
            return { nome, data, estilo, horario };
        });
        mostrarEventos(eventos);
    };
    reader.readAsText(file);
}

// Input para carregar CSV manualmente
const inputCSV = document.createElement("input");
inputCSV.type = "file";
inputCSV.accept = ".csv";
inputCSV.style.marginBottom = "10px";
inputCSV.onchange = e => carregarCSV(e.target.files[0]);
document.querySelector(".container section").prepend(inputCSV);

// Mostrar eventos
function mostrarEventos(eventosFiltrados) {
    lista.innerHTML = "";

    eventosFiltrados.forEach((evento, index) => {
        const div = document.createElement("div");
        div.innerHTML = `
            <h3>${evento.nome}</h3>
            <p>Data: ${evento.data}</p>
            <p>Estilo: ${evento.estilo}</p>
            <p>Horário: ${evento.horario}</p>
            <button onclick="editarEvento(${index})">Editar</button>
            <button onclick="excluirEvento(${index})">Excluir</button>
            <hr>
        `;
        lista.appendChild(div);
    });
}

// Filtro por nome
inputNome.addEventListener("input", () => {
    const texto = inputNome.value.toLowerCase();
    const filtrados = eventos.filter(e =>
        e.nome.toLowerCase().includes(texto)
    );
    mostrarEventos(filtrados);
});

// Adicionar evento manualmente
function adicionarEvento(nome, data, estilo, horario) {
    eventos.push({ nome, data, estilo, horario });
    mostrarEventos(eventos);
}

// Excluir evento
function excluirEvento(index) {
    eventos.splice(index, 1);
    mostrarEventos(eventos);
}

// Editar evento
function editarEvento(index) {
    const evento = eventos[index];
    const novoNome = prompt("Nome:", evento.nome);
    const novaData = prompt("Data:", evento.data);
    const novoEstilo = prompt("Estilo:", evento.estilo);
    const novoHorario = prompt("Horário:", evento.horario);

    if (novoNome && novaData && novoEstilo && novoHorario) {
        eventos[index] = {
            nome: novoNome,
            data: novaData,
            estilo: novoEstilo,
            horario: novoHorario
        };
        mostrarEventos(eventos);
    }
}

// Exportar CSV
function exportarCSV() {
    const csv = eventos.map(e => [e.nome, e.data, e.estilo, e.horario].join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "eventos.csv";
    a.click();
    URL.revokeObjectURL(url);
}

// Botão para exportar CSV
const btnExport = document.createElement("button");
btnExport.textContent = "Exportar CSV";
btnExport.onclick = exportarCSV;
document.querySelector(".container section").appendChild(btnExport);
