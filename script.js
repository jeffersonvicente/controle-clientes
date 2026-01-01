/*Seleção de elementos*/
const form = document.getElementById("formCliente");
const inputNome = document.getElementById("nome");
const inputCidade = document.getElementById("cidade");
const selectTipo = document.getElementById("tipo");
const inputBusca = document.getElementById("busca");
const listaClientes = document.getElementById("listaClientes");

/*Array principal de Clientes*/
let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

/*Função para renderizar a lista de clientes*/
function renderizarClientes(lista) {
    listaClientes.innerHTML = "";

    if (lista.length === 0) {
    listaClientes.innerHTML = `
        <p style="padding: 20px; color: #6b7280;">
            Nenhum cliente encontrado 🔍
        </p>
    `;
    return;
    }


    lista.forEach((cliente, index) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${cliente.nome}</h3>
            <p><strong>Cidade:</strong> ${cliente.cidade}</p>
            <p><strong>Tipo:</strong> ${cliente.tipo}</p>
            <button onclick="removerCliente(${index})">Remover</button>
            `;

        listaClientes.appendChild(card);
    });
}

/*Adicionar Cliente*/
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = inputNome.value.trim();
    const cidade = inputCidade.value.trim();
    const tipo = selectTipo.value;

    if (nome === "" || cidade === "" || tipo === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }
    
    const novoCliente = {
        nome, 
        cidade, 
        tipo 
    };

    clientes.push(novoCliente);
    localStorage.setItem("clientes", JSON.stringify(clientes));

    renderizarClientes(clientes);

    form.reset();

});

/*Remover Cliente*/

function removerCliente(index) {
    clientes.splice(index, 1);
    localStorage.setItem("clientes", JSON.stringify(clientes));
    renderizarClientes(clientes);
}

/*Buscar Cliente*/
inputBusca.addEventListener("input", function () {
    const termo = inputBusca.value.toLowerCase();

    const clientesFiltrados = clientes.filter(cliente =>
        cliente.nome.toLowerCase().includes(termo)
    );

    renderizarClientes(clientesFiltrados);
});

/*Renderizar lista inicial*/
renderizarClientes(clientes);
