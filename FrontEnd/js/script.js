
const listaProdutos = document.getElementById("lista-produtos");
const listaCompras = document.getElementById("lista-compras");
const menuCarrinho = document.getElementById("menu-carrinho");
const itensCarrinho = document.getElementById("itens-carrinho");
const contadorCarrinho = document.getElementById("contador-carrinho");
const valorTotal = document.getElementById("valor-total");

let carrinho = [];

const API_URL = "http://localhost:5177/api";

async function carregarProdutos() {
    try {
        const resposta = await fetch(`${API_URL}/Produtos`);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar produtos.");
        }

        const produtos = await resposta.json();

        listaProdutos.innerHTML = "";

        produtos.forEach(produto => {
            const card = document.createElement("div");

            card.classList.add("produto");

            card.innerHTML = `
                <div class="imagem-produto">
                    <img src="${produto.imagem || 'https://placehold.co/400x300/171717/D6B46A?text=XI+JIN+WATCH'}"
                        alt="${produto.nome}">
                </div>

                <h3>${produto.nome}</h3>

                <p>${produto.descricao}</p>

                <span class="preco">
                    ${produto.preco.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </span>

                <div class="controle-produto">
                    <span>Quantidade</span>

                    <div class="seletor-quantidade">
                        <button type="button" class="diminuir-produto">−</button>
                        <span class="quantidade-produto">1</span>
                        <button type="button" class="aumentar-produto">+</button>
                    </div>
                </div>

                <button class="adicionar-carrinho">
                    <i class="fa-solid fa-cart-plus"></i>
                    Adicionar ao carrinho
                </button>
            `;

            listaProdutos.appendChild(card);

            let quantidadeSelecionada = 1;

            const campoQuantidade = card.querySelector(".quantidade-produto");
            const botaoDiminuir = card.querySelector(".diminuir-produto");
            const botaoAumentar = card.querySelector(".aumentar-produto");
            const botaoAdicionar = card.querySelector(".adicionar-carrinho");

            botaoAumentar.addEventListener("click", () => {
                quantidadeSelecionada++;
                campoQuantidade.textContent = quantidadeSelecionada;
            });

            botaoDiminuir.addEventListener("click", () => {
                if (quantidadeSelecionada > 1) {
                    quantidadeSelecionada--;
                    campoQuantidade.textContent = quantidadeSelecionada;
                }
            });

            botaoAdicionar.addEventListener("click", () => {
                adicionarAoCarrinho(produto, quantidadeSelecionada);
                alert(`${produto.nome} adicionado ao carrinho!`);
            });
        });

    } catch (erro) {
        console.error("Erro:", erro);
    }
}

async function carregarCompras() {
    try {
        const resposta = await fetch(`${API_URL}/Compras`);

        if (!resposta.ok) {
            throw new Error("Erro ao carregar compras.");
        }

        const compras = await resposta.json();

        listaCompras.innerHTML = "";

        if (compras.length === 0) {
            listaCompras.innerHTML = `
                <p class="carrinho-vazio">
                    Nenhuma compra realizada ainda.
                </p>
            `;
            return;
        }

        compras.forEach(compra => {
            const card = document.createElement("div");

            card.classList.add("card-compra");

            card.innerHTML = `
                <h3>Compra #${compra.id}</h3>

                <p>
                    <strong>Cliente:</strong>
                    ${compra.cliente}
                </p>

                <p>
                    <strong>Data:</strong>
                    ${new Date(compra.dataCompra).toLocaleString("pt-BR")}
                </p>

                <div class="produtos-comprados">
                    ${compra.itens.map(item => `
                        <div class="produto-comprado">
                            <span>${item.nomeProduto}</span>

                            <span>
                                Quantidade: ${item.quantidade}
                            </span>

                            <strong>
                                ${(item.precoUnitario * item.quantidade).toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL"
                                })}
                            </strong>
                        </div>
                    `).join("")}
                </div>

                <div class="total-compra">
                    <span>Total da compra:</span>

                    <strong>
                        ${compra.valorTotal.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL"
                        })}
                    </strong>
                </div>
            `;

            listaCompras.appendChild(card);
        });

    } catch (erro) {
        console.error("Erro ao carregar compras:", erro);

        listaCompras.innerHTML = `
            <p>Não foi possível carregar suas compras.</p>
        `;
    }
}

function adicionarAoCarrinho(produto, quantidade) {
    const produtoExistente = carrinho.find(item => item.id === produto.id);

    if (produtoExistente) {
        produtoExistente.quantidade += quantidade;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: quantidade
        });
    }

    atualizarCarrinho();
}

function atualizarCarrinho() {
    const quantidadeTotal = carrinho.reduce((total, item) => {
        return total + item.quantidade;
    }, 0);

    contadorCarrinho.textContent = quantidadeTotal;

    const total = carrinho.reduce((soma, item) => {
        return soma + (item.preco * item.quantidade);
    }, 0);

    valorTotal.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    renderizarCarrinho();
}

function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <p class="carrinho-vazio">
                Seu carrinho está vazio.
            </p>
        `;
        return;
    }

    carrinho.forEach(item => {
        const produtoCarrinho = document.createElement("div");

        produtoCarrinho.classList.add("item-carrinho");

        produtoCarrinho.innerHTML = `
            <img
                src="${item.imagem || 'https://placehold.co/100x100/171717/D6B46A?text=Relogio'}"
                alt="${item.nome}"
            >

            <div class="informacoes-item">
                <h3>${item.nome}</h3>

                <p>
                    ${(item.preco * item.quantidade).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </p>

                <div class="acoes-quantidade">
                    <button class="diminuir">−</button>
                    <span>${item.quantidade}</span>
                    <button class="aumentar">+</button>

                    <button class="remover">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;

        itensCarrinho.appendChild(produtoCarrinho);

        produtoCarrinho.querySelector(".aumentar").addEventListener("click", () => {
            item.quantidade++;
            atualizarCarrinho();
        });

        produtoCarrinho.querySelector(".diminuir").addEventListener("click", () => {
            if (item.quantidade > 1) {
                item.quantidade--;
            } else {
                carrinho = carrinho.filter(produto => produto.id !== item.id);
            }

            atualizarCarrinho();
        });

        produtoCarrinho.querySelector(".remover").addEventListener("click", () => {
            carrinho = carrinho.filter(produto => produto.id !== item.id);
            atualizarCarrinho();
        });
    });
}

document.getElementById("abrir-carrinho").addEventListener("click", () => {
    menuCarrinho.classList.add("ativo");
    document.getElementById("fundo-carrinho").classList.add("ativo");
});

document.getElementById("fechar-carrinho").addEventListener("click", () => {
    menuCarrinho.classList.remove("ativo");
    document.getElementById("fundo-carrinho").classList.remove("ativo");
});

document.getElementById("fundo-carrinho").addEventListener("click", () => {
    menuCarrinho.classList.remove("ativo");
    document.getElementById("fundo-carrinho").classList.remove("ativo");
});

const botaoFinalizar = document.getElementById("finalizar-compra");
const modalCompra = document.getElementById("modal-compra");
const totalConfirmacao = document.getElementById("total-confirmacao");

botaoFinalizar.addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const total = carrinho.reduce((soma, item) => {
        return soma + (item.preco * item.quantidade);
    }, 0);

    totalConfirmacao.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    menuCarrinho.classList.remove("ativo");
    document.getElementById("fundo-carrinho").classList.remove("ativo");

    modalCompra.classList.add("ativo");
});

document.getElementById("fechar-modal").addEventListener("click", () => {
    modalCompra.classList.remove("ativo");
});

const botaoConfirmar = document.getElementById("confirmar-compra");
const modalSucesso = document.getElementById("modal-sucesso");

botaoConfirmar.addEventListener("click", async () => {
    const nomeCliente = document.getElementById("nome-cliente").value.trim();

    if (nomeCliente === "") {
        alert("Digite seu nome para continuar.");
        return;
    }

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio.");
        return;
    }

    const dadosCompra = {
        cliente: nomeCliente,
        itens: carrinho.map(item => ({
            produtoId: item.id,
            quantidade: item.quantidade
        }))
    };

    try {
        botaoConfirmar.disabled = true;
        botaoConfirmar.textContent = "Registrando compra...";

        const resposta = await fetch(`${API_URL}/Compras`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosCompra)
        });

        if (!resposta.ok) {
            const mensagemErro = await resposta.text();
            throw new Error(mensagemErro || "Não foi possível registrar a compra.");
        }

        carrinho = [];
        atualizarCarrinho();

        await carregarCompras();

        document.getElementById("nome-cliente").value = "";

        modalCompra.classList.remove("ativo");
        modalSucesso.classList.add("ativo");

    } catch (erro) {
        console.error("Erro ao registrar compra:", erro);

        alert("Não foi possível registrar sua compra. Verifique a conexão com a API e tente novamente.");

    } finally {
        botaoConfirmar.disabled = false;
        botaoConfirmar.textContent = "Confirmar compra";
    }
});

document.getElementById("fechar-sucesso").addEventListener("click", () => {
    modalSucesso.classList.remove("ativo");
});

carregarProdutos();
carregarCompras();
