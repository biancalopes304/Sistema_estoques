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

        itens2(nome, marca, quantidade);

        alert("Produto cadastrado com sucesso!");

    } catch (erro) {
        console.log(erro);
        alert("Não foi possível cadastrar o produto!");
    }
}

function itens2(nome, marca, quantidade) {
    const add = document.getElementById("add");

    for (let c = 0; c < add.children.length; c++) {
        const produto = add.children[c];

        if (produto.dataset.nome === nome.toLowerCase()) {
            alert("Produto já cadastrado!");
            return;
        }
    }

    const div = document.createElement("div");

    div.dataset.nome = nome.toLowerCase();

    div.textContent =
        `${nome} | ${marca} | Quantidade: ${quantidade}`;

    add.appendChild(div);
}

async function carregarProdutos() {
    try {
        const resposta = await fetch(
            "https://sistema-estoques.onrender.com/produtos"
        );

        const produtos = await resposta.json();

        const add = document.getElementById("add");

        add.innerHTML = "";

        produtos.forEach(produto => {
            itens2(
                produto.nome,
                produto.marca,
                produto.quantidade
            );
        });

    } catch (erro) {
        console.log("Erro ao carregar produtos:", erro);
    }
}
carregarProdutos();