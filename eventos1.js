// Lista de eventos (simulando uma API)
const eventos = [
    {
        nome: "Feira de Tecnologia",
        estilo: "Tecnologia",
        hora: "Tarde",
        data: "2026-02-15",
        local: "Centro de Convenções"
    },
    {
        nome: "Festival Infantil",
        estilo: "Infantil",
        hora: "Manhã",
        data: "2026-02-10",
        local: "Praça Central"
    },
    {
        nome: "Palestra de Saúde",
        estilo: "Saúde",
        hora: "Noite",
        data: "2026-02-20",
        local: "Auditório Municipal"
    },
    {
        nome: "Oficina Educacional",
        estilo: "Educacional",
        hora: "Tarde",
        data: "2026-02-18",
        local: "Escola Técnica"
    }
];

// Elementos da tela
const lista = document.getElementById("lista");
const inputBusca = document.getElementById("name");
const filtroEstilo = document.getElementById("estilo");
const filtroHora = document.getElementById("Hora");
const filtroData = document.getElementById("p4");

// Função para mostrar eventos
function mostrarEventos(eventosFiltrados) {
    lista.innerHTML = "";

    if (eventosFiltrados.length === 0) {
        lista.innerHTML = "<p>Nenhum evento encontrado 😢</p>";
        return;
    }

    eventosFiltrados.forEach(evento => {
        const div = document.createElement("div");
        div.classList.add("evento");

        div.innerHTML = `
            <h3>${evento.nome}</h3>
            <p><b>Estilo:</b> ${evento.estilo}</p>
            <p><b>Horário:</b> ${evento.hora}</p>
            <p><b>Data:</b> ${evento.data}</p>
            <p><b>Local:</b> ${evento.local}</p>
        `;

        lista.appendChild(div);
    });
}

// Função de filtro
function filtrarEventos() {
    const texto = inputBusca.value.toLowerCase();
    const estilo = filtroEstilo.value;
    const hora = filtroHora.value;
    const data = filtroData.value;

    const filtrados = eventos.filter(evento => {
        return (
            (evento.nome.toLowerCase().includes(texto)) &&
            (estilo === "" || evento.estilo === estilo) &&
            (hora === "" || evento.hora === hora) &&
            (data === "" || evento.data === data)
        );
    });

    mostrarEventos(filtrados);
}

// Eventos dos filtros
inputBusca.addEventListener("input", filtrarEventos);
filtroEstilo.addEventListener("change", filtrarEventos);
filtroHora.addEventListener("change", filtrarEventos);
filtroData.addEventListener("change", filtrarEventos);

// Mostrar tudo quando a página abre
mostrarEventos(eventos);
