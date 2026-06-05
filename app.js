document.addEventListener("DOMContentLoaded", () => {

    renderCategorias();
    renderDestaques();
    renderProdutores();

});

function renderCategorias() {

    const container =
    document.getElementById("categoriasContainer");

    if (container) {
        container.innerHTML =
    getCategorias().map(cat => `

        <article class="escolha-card">

            <div class="escolha-card-imagem">

                <img src="https://picsum.photos/seed/${cat.slug}/800/600">

                <div class="escolha-card-imagem-overlay"></div>

            </div>

            <div class="escolha-card-corpo">

                <span class="escolha-card-icone">
                    ${cat.emoji}
                </span>

                <h3>${cat.nome}</h3>

            </div>

        </article>

    `).join("");

}
}

function renderDestaques() {

    const container =
    document.getElementById("destaquesContainer");

    container.innerHTML =
    getProdutosDestaque().map(produto => {

        const produtor =
        getProdutorById(produto.produtorId);

        return `

        <article class="produto-card">

            <div class="produto-foto">

                <img src="${produto.foto}">

                <span class="produto-destaque-badge">
                    Destaque
                </span>

            </div>

            <div class="produto-info">

                <h4>${produto.nome}</h4>

                <p class="produto-descricao">
                    ${produto.descricao}
                </p>

                <div class="produto-produtor">
                    ${produtor.nome}
                </div>

                <div class="produto-rodape">

                    <span class="produto-preco">
                        R$ ${produto.preco.toFixed(2)}
                    </span>

                </div>

            </div>

        </article>

        `;
    }).join("");

}

function renderProdutores() {

    const container =
    document.getElementById("produtoresContainer");

    container.innerHTML =
    getProdutores().map(produtor => `

        <article class="produtor-card">

            <div class="produtor-foto-wrapper">

                <img src="${produtor.foto}">

                <span class="produtor-especialidade-badge">
                    ${produtor.especialidade}
                </span>

            </div>

            <div class="produtor-info">

                <h3>${produtor.nome}</h3>

                <p>${produtor.historia}</p>

            </div>

        </article>

    `).join("");

}