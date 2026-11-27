// Todos os produtos da loja
const produtos = [
    {
        id: 1,
        nome: "iPhone 15",
        categoria: "Celulares",
        preco: 4999.90,
        imagem: "imagens/iphone15.png"
    },

    {
        id: 2,
        nome: "Galaxy S24",
        categoria: "Celulares",
        preco: 4299.90,
        imagem: "imagens/galaxys24.png"
    },

    {
        id: 3,
        nome: "MacBook Air",
        categoria: "Notebooks",
        preco: 8499.90,
        imagem: "imagens/MacBookAir.png"
    },

    {
        id: 4,
        nome: "Notebook Dell Inspiron",
        categoria: "Notebooks",
        preco: 3899.90,
        imagem: "imagens/NotebookDellInspiron.png"
    },

    {
        id: 5,
        nome: "Fone Bluetooth",
        categoria: "Áudio",
        preco: 299.90,
        imagem: "imagens/Fone.png"
    },

    {
        id: 6,
        nome: "Caixa de Som Bluetooth",
        categoria: "Áudio",
        preco: 449.90,
        imagem: "imagens/jbl.png"
    },

    {
        id: 7,
        nome: "Mouse Sem Fio",
        categoria: "Acessórios",
        preco: 149.90,
        imagem: "imagens/mouse.png"
    },

    {
        id: 8,
        nome: "Teclado Mecânico",
        categoria: "Acessórios",
        preco: 349.90,
        imagem: "imagens/teclado.png"
    }
];

// Elementos do HTML
const listaProdutos = document.getElementById("listaProdutos");
const filtroCategoria = document.getElementById("filtroCategoria");

// Função para renderizar os produtos
function renderizarProdutos(produtosParaExibir) {

    if (produtosParaExibir.length === 0) {
        listaProdutos.innerHTML = `
            <p>Nenhum produto encontrado nessa categoria.</p>
        `;
        return;
    }

    listaProdutos.innerHTML = produtosParaExibir.map((produto) => {

        const precoFormatado = produto.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        return `
            <article class="card-produto">

                <img
                    src="${produto.imagem}"
                    alt="Imagem do produto ${produto.nome}"
                >

                <div class="info-produto">

                    <span class="categoria">
                        ${produto.categoria}
                    </span>

                    <h3>${produto.nome}</h3>

                    <span class="preco">
                        ${precoFormatado}
                    </span>

                </div>

            </article>
        `;

    }).join("");
}

// Função responsável pelo filtro
function filtrarProdutos() {

    const categoriaSelecionada = filtroCategoria.value;

    if (categoriaSelecionada === "todos") {
        renderizarProdutos(produtos);
        return;
    }

    const produtosFiltrados = produtos.filter((produto) => {
        return produto.categoria === categoriaSelecionada;
    });

    renderizarProdutos(produtosFiltrados);
}

// Quando o usuário mudar o select
filtroCategoria.addEventListener("change", filtrarProdutos);

// Exibe todos os produtos ao abrir a página
renderizarProdutos(produtos);
