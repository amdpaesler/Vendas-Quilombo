document.addEventListener("DOMContentLoaded", () => {
    
    const listaCategorias = document.getElementById("listaCategorias");
    const listaProdutores = document.getElementById("listaProdutores");
    const gridProdutos = document.getElementById("gridProdutos");
    const contagemProdutos = document.getElementById("contagemProdutos");
    const filtroTodos = document.getElementById("filtroTodos");
    const buscaTermo = document.getElementById("buscaTermo");
    
    const btnToggleFiltros = document.getElementById("btnToggleFiltros");
    const sidebarFiltros = document.getElementById("sidebarFiltros");

    // 1. Ler Parâmetros da URL
    const urlParams = new URLSearchParams(window.location.search);
    const paramCategoria = urlParams.get('categoria');
    const paramProdutor = urlParams.get('produtor');

    if (paramCategoria || paramProdutor) {
        filtroTodos.checked = false;
    }

    // 2. Renderizar Checkboxes Dinamicamente
    renderFiltrosListas();

    // 3. Listeners de Filtro Geral ("Todos" e "Busca")
    filtroTodos.addEventListener("change", (e) => {
        if (e.target.checked) {
            document.querySelectorAll('.chk-categoria, .chk-produtor').forEach(chk => chk.checked = false);
            buscaTermo.value = "";
            aplicarFiltros();
        } else {
            // Previne desmarcar "Todos" sem ter outra opção marcada
            e.target.checked = true;
        }
    });

    buscaTermo.addEventListener("input", () => {
        verificarEstadoFiltroTodos();
        aplicarFiltros();
    });

    // 4. Lógica de Responsividade (Sidebar Toggle)
    function handleResize() {
        if (window.innerWidth <= 860) {
            btnToggleFiltros.style.display = "flex";
            sidebarFiltros.style.display = sidebarFiltros.classList.contains("aberto") ? "block" : "none";
        } else {
            btnToggleFiltros.style.display = "none";
            sidebarFiltros.style.display = "block";
        }
    }
    window.addEventListener("resize", handleResize);
    handleResize(); // Executa na inicialização

    btnToggleFiltros.addEventListener("click", () => {
        const isAberto = sidebarFiltros.classList.toggle("aberto");
        sidebarFiltros.style.display = isAberto ? "block" : "none";
        btnToggleFiltros.textContent = isAberto ? "Ocultar Filtros" : "Mostrar Filtros";
    });

    // 5. Inicializar Layout com Filtros Atuais
    aplicarFiltros();


    /* ==========================================
       FUNÇÕES INTERNAS
       ========================================== */

    function renderFiltrosListas() {
    const listaCategorias = document.getElementById("listaCategorias");
    const listaProdutores = document.getElementById("listaProdutores");

    // Preenche as Categorias vindas do dados.js
    if (listaCategorias) {
        listaCategorias.innerHTML = getCategorias().map(cat => `
            <label style="display: flex; align-items: center; gap: 0.5em; margin-bottom: 0.5em; cursor: pointer;">
                <input type="checkbox" class="chk-categoria" value="${cat.id}">
                <span>${cat.emoji} ${cat.nome}</span>
            </label>
        `).join("");
    }

    // Preenche os Produtores vindos do dados.js
    if (listaProdutores) {
        listaProdutores.innerHTML = getProdutores().map(prod => `
            <label style="display: flex; align-items: center; gap: 0.5em; margin-bottom: 0.5em; cursor: pointer;">
                <input type="checkbox" class="chk-produtor" value="${prod.id}">
                <span>${prod.nome}</span>
            </label>
        `).join("");
    }

    // Vincula os eventos de mudança aos novos checkboxes criados
    document.querySelectorAll('.chk-categoria, .chk-produtor').forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            if (filtroTodos) filtroTodos.checked = false; // Desmarca "Todos" ao selecionar um filtro específico
            aplicarFiltros();
        });
    });
}

    function verificarEstadoFiltroTodos() {
        const qtdMarcados = document.querySelectorAll('.chk-categoria:checked, .chk-produtor:checked').length;
        const temBusca = buscaTermo.value.trim().length > 0;

        if (qtdMarcados > 0 || temBusca) {
            filtroTodos.checked = false;
        } else {
            filtroTodos.checked = true;
        }
    }

    function aplicarFiltros() {
        const termo = buscaTermo.value.toLowerCase().trim();
        const catsMarcados = Array.from(document.querySelectorAll('.chk-categoria:checked')).map(cb => Number(cb.value));
        const prodsMarcados = Array.from(document.querySelectorAll('.chk-produtor:checked')).map(cb => Number(cb.value));

        // Partimos de todos os produtos do dados.js
        let produtosFiltrados = getProdutos();

        // Se "Todos" não estiver marcado, fazemos o refinamento por interseção
        if (!filtroTodos.checked) {
            
            // Filtro Categoria
            if (catsMarcados.length > 0) {
                produtosFiltrados = produtosFiltrados.filter(p => catsMarcados.includes(p.categoriaId));
            }

            // Filtro Produtor
            if (prodsMarcados.length > 0) {
                produtosFiltrados = produtosFiltrados.filter(p => prodsMarcados.includes(p.produtorId));
            }

            // Filtro Texto (Nome ou Descrição)
            if (termo) {
                produtosFiltrados = produtosFiltrados.filter(p => 
                    p.nome.toLowerCase().includes(termo) || 
                    p.descricao.toLowerCase().includes(termo)
                );
            }
        }

        renderGrid(produtosFiltrados);
    }

    function renderGrid(produtos) {
        // Atualiza Badge/Texto de contagem
        contagemProdutos.innerHTML = `Mostrando <strong>${produtos.length}</strong> produto${produtos.length !== 1 ? 's' : ''}`;

        // Empty State (já configurado no style.css base)
        if (produtos.length === 0) {
            gridProdutos.innerHTML = `
                <div class="estado-vazio">
                    <span class="estado-vazio-icone">🍃</span>
                    <h3>Nenhum produto encontrado</h3>
                    <p>Tente ajustar seus filtros ou o termo de busca.</p>
                </div>
            `;
            return;
        }

        // Renderiza os Cards
        gridProdutos.innerHTML = produtos.map(p => {
            const produtor = getProdutorById(p.produtorId);
            const categoria = getCategoriaById(p.categoriaId);

            return `
            <article class="produto-card">
                <div class="produto-foto">
                    <img src="${p.foto}" alt="${p.nome}">
                    ${p.destaque ? '<span class="produto-destaque-badge">Destaque</span>' : ''}
                </div>
                <div class="produto-info">
                    <h4>${p.nome}</h4>
                    <p class="produto-descricao" style="font-size: 0.72rem; color: var(--cor-musgo); margin-bottom: 0.3rem;">
                        ${categoria.nome}
                    </p>
                    <div class="produto-produtor">${produtor.nome}</div>
                    
                    <div class="produto-rodape" style="margin-top: 1rem;">
                        <span class="produto-preco">R$ ${p.preco.toFixed(2).replace('.', ',')}</span>
                        <button class="btn-ver-produto">Ver Detalhes</button>
                    </div>
                </div>
            </article>
            `;
        }).join("");
    }
});