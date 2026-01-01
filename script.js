const btnBuscar = document.getElementById("btnBuscar");
const inputCep = document.getElementById("cep");
const resultado = document.getElementById("resultado");

function buscarCep() {
    const cep = inputCep.value.trim();

    if (cep.length !== 8 || isNaN(cep)) {
        resultado.innerHTML = "<p style='color:red;'>CEP inválido</p>";
        return;
    }

    resultado.innerHTML = "🔄 Buscando endereço...";

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(dados => {
            if (dados.erro) {
                resultado.innerHTML = "<p style='color:red;'>CEP não encontrado</p>";
                return;
            }

            resultado.innerHTML = `
                <h3>Endereço</h3>
                <p><strong>Logradouro:</strong> ${dados.logradouro}</p>
                <p><strong>Bairro:</strong> ${dados.bairro}</p>
                <p><strong>Cidade:</strong> ${dados.localidade}</p>
                <p><strong>Estado:</strong> ${dados.uf}</p>
            `;
        })
        .catch(() => {
            resultado.innerHTML = "<p style='color:red;'>Erro ao consultar API</p>";
        });
}

btnBuscar.addEventListener("click", buscarCep);

inputCep.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        buscarCep();
    }
});
