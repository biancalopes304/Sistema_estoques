// Guarda todos os produtos que vieram da API na memória
let listaProdutos = [];

async function enviar() {
    const nome = document.getElementById("nome").value.trim();
    const marca = document.getElementById("marca").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const categoria_id = Number(document.getElementById("categoria").value);

    if (!nome || !marca || !quantidade || quantidade <= 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    const dado = {
        nome: nome,
        marca: marca,
        quantidade: quantidade,
        categoria_id: categoria_id
    };

    try {
        const resposta = await fetch("https://sistema-estoques.onrender.com/produtos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dado)
        });

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar produto");
        }

        // Recarrega a lista do banco para manter o filtro sempre atualizado
        await carregarProdutos();

        alert("Produto cadastrado com sucesso!");

    } catch (erro) {
        console.log(erro);
        alert("Não foi possível cadastrar o produto!");
    }
}

function itens2(nome, marca, quantidade, categoria_id) {
    const add = document.getElementById("add");

    for (let c = 0; c < add.children.length; c++) {
        const produto = add.children[c];

    }

    const div = document.createElement("div");
    div.dataset.nome = nome.toLowerCase();
    div.dataset.categoria = categoria_id; // Salva o ID da categoria na div

    div.textContent = `${nome} | ${marca} | Quantidade: ${quantidade}`;

    add.appendChild(div);
}

// Função separada apenas para desenhar uma lista na tela
function renderizarLista(produtosParaMostrar) {
    const add = document.getElementById("add");
    add.innerHTML = "";

    produtosParaMostrar.forEach(produto => {
        itens2(
            produto.nome,
            produto.marca,
            produto.quantidade,
            produto.categoria_id
        );
    });
}

async function carregarProdutos() {
    try {
        const resposta = await fetch("https://sistema-estoques.onrender.com/produtos");
        
        // Salva os dados na variável global
        listaProdutos = await resposta.json();

        // Desenha todos os produtos na tela
        renderizarLista(listaProdutos);

    } catch (erro) {
        console.log("Erro ao carregar produtos:", erro);
    }
}

// Lógica dos botões de filtro
const botoesFiltro = document.querySelectorAll(".btn-filtro");

botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {

        const categoriaSelecionada = botao.getAttribute("data-categoria");

        if (categoriaSelecionada === "todos") {
            renderizarLista(listaProdutos);
        } else {
            // Filtra comparando o categoria_id (convertido para Number)
            const filtrados = listaProdutos.filter(
                produto => produto.categoria_id === Number(categoriaSelecionada)
            );
            renderizarLista(filtrados);
        }
    });
});

carregarProdutos();
