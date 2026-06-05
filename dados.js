/**
 * dados.js
 * Ecomuseu Quilombo Dona Bilina — Loja Comunitária
 *
 * Arquivo central de dados da aplicação.
 * Estruturado para facilitar futura substituição por chamadas à API PHP/MySQL.
 *
 * Quando integrar ao backend:
 *   - Substituir os arrays por fetch() ou XMLHttpRequest ao endpoint da API.
 *   - A interface HTML/CSS permanece inalterada.
 */

/* ============================================================
   CATEGORIAS
   ============================================================ */
const CATEGORIAS = [
  { id: 1, nome: "Fitoterapia e Bem-Estar",                emoji: "🌿", slug: "fitoterapia" },
  { id: 2, nome: "Doces, Compotas e Produtos Alimentícios", emoji: "🍯", slug: "alimentos" },
  { id: 3, nome: "Mudas e Jardinagem",                      emoji: "🌱", slug: "mudas" },
  { id: 4, nome: "Temperos e Ervas",                        emoji: "🧂", slug: "temperos" },
  { id: 5, nome: "Artesanato Têxtil",                       emoji: "🧵", slug: "textil" },
  { id: 6, nome: "Artesanato Decorativo",                   emoji: "🎨", slug: "decorativo" },
  { id: 7, nome: "Utilidades para Casa",                    emoji: "🪵", slug: "utilidades" },
  { id: 8, nome: "Infantil e Presentes",                    emoji: "👶", slug: "infantil" },
];

/* ============================================================
   PRODUTORES
   ============================================================ */
const PRODUTORES = [
  {
    id: 1,
    nome: "Maria Benedita da Silva",
    especialidade: "Fitoterápicos e Cosméticos Naturais",
    historia: "Filha de raizeira, Maria Benedita cresceu aprendendo com a natureza o que nenhum livro ensina. Há mais de 30 anos prepara pomadas, óleos e infusos com ervas do cerrado, transmitindo o conhecimento ancestral às novas gerações do quilombo.",
    foto: "https://picsum.photos/seed/prod1/400/400",
  },
  {
    id: 2,
    nome: "Dona Conceição Ferreira",
    especialidade: "Doces e Compotas Artesanais",
    historia: "Conceição aprendeu as receitas com sua avó ainda criança. Suas compotas de pequi, maracujá e jatobá são reconhecidas na região inteira. Cada pote carrega a memória afetiva da família e o sabor inconfundível do cerrado.",
    foto: "https://picsum.photos/seed/prod2/400/400",
  },
  {
    id: 3,
    nome: "Seu Antônio Quilombo",
    especialidade: "Mudas Nativas e Jardinagem",
    historia: "Antônio é o guardião das sementes do quilombo. Com paciência e sabedoria, cultiva mudas de espécies nativas ameaçadas de extinção, garantindo que a biodiversidade local sobreviva para as próximas gerações.",
    foto: "https://picsum.photos/seed/prod3/400/400",
  },
  {
    id: 4,
    nome: "Tereza Flor do Campo",
    especialidade: "Temperos e Ervas Medicinais",
    historia: "Tereza conduz o jardim de ervas mais diverso do quilombo. Seus temperos desidratados e sachês aromáticos chegam à mesa de famílias que buscam qualidade e origem garantida, direto do cerrado para a cozinha.",
    foto: "https://picsum.photos/seed/prod4/400/400",
  },
  {
    id: 5,
    nome: "Josefa Tecedeira",
    especialidade: "Artesanato Têxtil e Bordados",
    historia: "Josefa herdou o tear da bisavó e com ele tece histórias. Suas peças em algodão orgânico, tingidas com pigmentos naturais da terra, são obras de arte wearable que carregam símbolos da cultura quilombola.",
    foto: "https://picsum.photos/seed/prod5/400/400",
  },
  {
    id: 6,
    nome: "Seu Raimundo Madeireiro",
    especialidade: "Artesanato em Madeira e Decoração",
    historia: "Raimundo trabalha apenas com madeira de reflorestamento e galhos caídos. Suas esculturas e peças decorativas transformam o que seria descarte em beleza, honrando a floresta sem derrubá-la.",
    foto: "https://picsum.photos/seed/prod6/400/400",
  },
  {
    id: 7,
    nome: "Zilda das Cestarias",
    especialidade: "Cestaria e Utensílios de Casa",
    historia: "As mãos de Zilda dançam sobre o bambu com uma leveza que só vem de décadas de prática. Seus cestos, peneiras e tapetes em fibra natural são funcionais e belos, presença certa nas casas de quem valoriza o feito à mão.",
    foto: "https://picsum.photos/seed/prod7/400/400",
  },
  {
    id: 8,
    nome: "Ana Luz Brinquedos",
    especialidade: "Brinquedos e Presentes Infantis",
    historia: "Ana Luz acredita que a infância merece brinquedos com alma. Com pano, linha e muito amor, cria bonecas abayomis, chocalhos de semente e móbiles naturais que encantam crianças e adultos, conectando a nova geração às raízes.",
    foto: "https://picsum.photos/seed/prod8/400/400",
  },
];

/* ============================================================
   PRODUTOS
   — 40 produtos distribuídos entre as 8 categorias —
   ============================================================ */
const PRODUTOS = [
  /* ── 1. FITOTERAPIA E BEM-ESTAR ─────────────────────────── */
  {
    id: 1,
    nome: "Óleo de Copaíba Puro",
    categoriaId: 1,
    produtorId: 1,
    descricao: "Óleo extraído artesanalmente da copaíba nativa. Uso tópico para cicatrização, anti-inflamatório e hidratação profunda da pele.",
    preco: 38.90,
    foto: "https://picsum.photos/seed/p1/600/600",
    destaque: true,
  },
  {
    id: 2,
    nome: "Pomada de Arnica e Erva-Doce",
    categoriaId: 1,
    produtorId: 1,
    descricao: "Pomada artesanal à base de arnica, erva-doce e cera de abelha. Alivia dores musculares e contusões com eficácia natural.",
    preco: 24.50,
    foto: "https://picsum.photos/seed/p2/600/600",
  },
  {
    id: 3,
    nome: "Sachê de Lavanda e Camomila",
    categoriaId: 1,
    produtorId: 4,
    descricao: "Mistura relaxante de lavanda e camomila em sachê de algodão orgânico. Ideal para gavetas, travesseiros e ambientes.",
    preco: 14.00,
    foto: "https://picsum.photos/seed/p3/600/600",
  },
  {
    id: 4,
    nome: "Creme Hidratante de Babosa",
    categoriaId: 1,
    produtorId: 1,
    descricao: "Creme artesanal de gel de babosa, rosa mosqueta e manteiga de karité. Hidratação intensa sem conservantes artificiais.",
    preco: 32.00,
    foto: "https://picsum.photos/seed/p4/600/600",
    destaque: true,
  },
  {
    id: 5,
    nome: "Tintura Mãe de Espinheira Santa",
    categoriaId: 1,
    produtorId: 1,
    descricao: "Extrato concentrado de espinheira santa em álcool de cereais. Auxilia na saúde digestiva e úlceras. 30 ml.",
    preco: 19.90,
    foto: "https://picsum.photos/seed/p5/600/600",
  },

  /* ── 2. DOCES, COMPOTAS E ALIMENTOS ─────────────────────── */
  {
    id: 6,
    nome: "Compota de Pequi ao Natural",
    categoriaId: 2,
    produtorId: 2,
    descricao: "Pequis selecionados do cerrado preservados em salmoura leve. Sabor autêntico do interior, direto da mão de quem colheu.",
    preco: 22.00,
    foto: "https://picsum.photos/seed/p6/600/600",
    destaque: true,
  },
  {
    id: 7,
    nome: "Geleia de Maracujá do Cerrado",
    categoriaId: 2,
    produtorId: 2,
    descricao: "Geleia artesanal de maracujá-do-cerrado com açúcar demerara. Pote de 300g. Sem conservantes, feita em tachos de cobre.",
    preco: 18.50,
    foto: "https://picsum.photos/seed/p7/600/600",
  },
  {
    id: 8,
    nome: "Rapadura de Gengibre",
    categoriaId: 2,
    produtorId: 2,
    descricao: "Rapadura artesanal com gengibre fresco ralado. Rico em ferro e sabor marcante. Peça de 500g.",
    preco: 12.00,
    foto: "https://picsum.photos/seed/p8/600/600",
  },
  {
    id: 9,
    nome: "Mel de Abelha Nativa Jataí",
    categoriaId: 2,
    produtorId: 2,
    descricao: "Mel puro de abelha jataí sem ferrão, coletado sem prejudicar a colmeia. Sabor suave e textura líquida. Frasco 250ml.",
    preco: 45.00,
    foto: "https://picsum.photos/seed/p9/600/600",
    destaque: true,
  },
  {
    id: 10,
    nome: "Farinha de Mandioca Torrada",
    categoriaId: 2,
    produtorId: 2,
    descricao: "Farinha de mandioca torrada no forno a lenha, com granulometria fina e sabor inconfundível. Pacote 500g.",
    preco: 9.90,
    foto: "https://picsum.photos/seed/p10/600/600",
  },

  /* ── 3. MUDAS E JARDINAGEM ───────────────────────────────── */
  {
    id: 11,
    nome: "Muda de Pequizeiro",
    categoriaId: 3,
    produtorId: 3,
    descricao: "Muda de pequizeiro nativo do cerrado com aproximadamente 30cm. Pronta para plantio em solo fértil e bem drenado.",
    preco: 15.00,
    foto: "https://picsum.photos/seed/p11/600/600",
  },
  {
    id: 12,
    nome: "Kit 3 Mudas Medicinais",
    categoriaId: 3,
    produtorId: 3,
    descricao: "Kit com 3 mudas escolhidas: erva-cidreira, capim-limão e alecrim. Todas orgânicas e prontas para vaso ou horta.",
    preco: 25.00,
    foto: "https://picsum.photos/seed/p12/600/600",
    destaque: true,
  },
  {
    id: 13,
    nome: "Muda de Ipê Amarelo",
    categoriaId: 3,
    produtorId: 3,
    descricao: "Símbolo nacional em forma de muda. Ipê amarelo com 20 a 30cm, cultivado em substrato orgânico do quilombo.",
    preco: 18.00,
    foto: "https://picsum.photos/seed/p13/600/600",
  },
  {
    id: 14,
    nome: "Muda de Aroeira",
    categoriaId: 3,
    produtorId: 3,
    descricao: "Aroeira-do-sertão, árvore nativa de múltiplos usos: sombra, medicina e lenha de qualidade. Muda de 25cm.",
    preco: 12.00,
    foto: "https://picsum.photos/seed/p14/600/600",
  },
  {
    id: 15,
    nome: "Substrato Orgânico do Cerrado",
    categoriaId: 3,
    produtorId: 3,
    descricao: "Substrato preparado com compostagem de resíduos orgânicos do quilombo. Rico em nutrientes e sem agrotóxicos. Saco 5L.",
    preco: 20.00,
    foto: "https://picsum.photos/seed/p15/600/600",
  },

  /* ── 4. TEMPEROS E ERVAS ─────────────────────────────────── */
  {
    id: 16,
    nome: "Tempero Baiano Artesanal",
    categoriaId: 4,
    produtorId: 4,
    descricao: "Mistura de pimentas, cúrcuma, coentro e ervas secas, moída na hora. Sabor e aroma intensos. Pote 80g.",
    preco: 13.50,
    foto: "https://picsum.photos/seed/p16/600/600",
    destaque: true,
  },
  {
    id: 17,
    nome: "Cúrcuma em Pó Orgânica",
    categoriaId: 4,
    produtorId: 4,
    descricao: "Raiz de cúrcuma cultivada no quilombo, desidratada e moída artesanalmente. Anti-inflamatória e saborosa. Pote 50g.",
    preco: 11.00,
    foto: "https://picsum.photos/seed/p17/600/600",
  },
  {
    id: 18,
    nome: "Ervas para Chá Digestivo",
    categoriaId: 4,
    produtorId: 4,
    descricao: "Blend de boldo, hortelã e gengibre secos ao sol. Mistura para infuso digestivo. Sachê 30g rende aprox. 15 xícaras.",
    preco: 10.00,
    foto: "https://picsum.photos/seed/p18/600/600",
  },
  {
    id: 19,
    nome: "Alecrim Defumado em Maço",
    categoriaId: 4,
    produtorId: 4,
    descricao: "Ramos de alecrim levemente defumados, secos à sombra. Para uso culinário ou espiritual. Maço de 40g.",
    preco: 8.50,
    foto: "https://picsum.photos/seed/p19/600/600",
  },
  {
    id: 20,
    nome: "Pimenta Biquinho em Conserva",
    categoriaId: 4,
    produtorId: 4,
    descricao: "Pimenta biquinho colhida no roçado, conservada em azeite e ervas. Picância leve, aroma intenso. Pote 200ml.",
    preco: 17.00,
    foto: "https://picsum.photos/seed/p20/600/600",
  },

  /* ── 5. ARTESANATO TÊXTIL ────────────────────────────────── */
  {
    id: 21,
    nome: "Bolsa de Palha Trançada",
    categoriaId: 5,
    produtorId: 5,
    descricao: "Bolsa artesanal em palha de buriti, com alça de couro natural. Peça única, cada bolsa tem textura e cor particulares.",
    preco: 85.00,
    foto: "https://picsum.photos/seed/p21/600/600",
    destaque: true,
  },
  {
    id: 22,
    nome: "Pano de Prato Bordado",
    categoriaId: 5,
    produtorId: 5,
    descricao: "Pano de prato em algodão cru com bordado à mão de motivos do cerrado. Jogo com 2 unidades.",
    preco: 35.00,
    foto: "https://picsum.photos/seed/p22/600/600",
  },
  {
    id: 23,
    nome: "Colcha de Retalhos",
    categoriaId: 5,
    produtorId: 5,
    descricao: "Colcha confeccionada com retalhos de tecido orgânico tingido com pigmentos naturais. Solteiro 150x200cm.",
    preco: 220.00,
    foto: "https://picsum.photos/seed/p23/600/600",
    destaque: true,
  },
  {
    id: 24,
    nome: "Toalha de Mesa com Crochê",
    categoriaId: 5,
    produtorId: 5,
    descricao: "Toalha de mesa em linho natural com barra de crochê feita à mão. 1,50m x 2,00m. Peça única.",
    preco: 130.00,
    foto: "https://picsum.photos/seed/p24/600/600",
  },
  {
    id: 25,
    nome: "Cachecol em Lã Natural",
    categoriaId: 5,
    produtorId: 5,
    descricao: "Cachecol tecido em tear manual com lã natural não beneficiada. Cores terrosas que remetem ao cerrado.",
    preco: 65.00,
    foto: "https://picsum.photos/seed/p25/600/600",
  },

  /* ── 6. ARTESANATO DECORATIVO ────────────────────────────── */
  {
    id: 26,
    nome: "Escultura em Raiz de Madeira",
    categoriaId: 6,
    produtorId: 6,
    descricao: "Peça escultural única, talhada em raiz de árvore caída. Forma orgânica que dialoga com a natureza. Aprox. 30cm.",
    preco: 95.00,
    foto: "https://picsum.photos/seed/p26/600/600",
    destaque: true,
  },
  {
    id: 27,
    nome: "Porta-Retratos em Bambu",
    categoriaId: 6,
    produtorId: 6,
    descricao: "Porta-retratos rústico em bambu serrado e lixado. Para foto 10x15cm. Acabamento em óleo de linhaça.",
    preco: 28.00,
    foto: "https://picsum.photos/seed/p27/600/600",
  },
  {
    id: 28,
    nome: "Vasinho de Argila Pintado",
    categoriaId: 6,
    produtorId: 6,
    descricao: "Vaso de argila modelado à mão e pintado com pigmentos naturais. Para plantas pequenas ou como enfeite. 15cm.",
    preco: 42.00,
    foto: "https://picsum.photos/seed/p28/600/600",
  },
  {
    id: 29,
    nome: "Móbile de Sementes e Palha",
    categoriaId: 6,
    produtorId: 6,
    descricao: "Móbile suspenso feito com sementes do cerrado, palha e linha de algodão. Traz o ritmo da natureza ao ambiente.",
    preco: 55.00,
    foto: "https://picsum.photos/seed/p29/600/600",
  },
  {
    id: 30,
    nome: "Quadro com Mapa do Quilombo",
    categoriaId: 6,
    produtorId: 6,
    descricao: "Impressão artística do mapa desenhado à mão do território quilombola, emoldurada em madeira rústica. 40x30cm.",
    preco: 78.00,
    foto: "https://picsum.photos/seed/p30/600/600",
    destaque: true,
  },

  /* ── 7. UTILIDADES PARA CASA ─────────────────────────────── */
  {
    id: 31,
    nome: "Cesto de Vime Multiuso",
    categoriaId: 7,
    produtorId: 7,
    descricao: "Cesto de vime natural trançado à mão. Ideal para frutas, pães ou organização. Diâmetro 30cm.",
    preco: 48.00,
    foto: "https://picsum.photos/seed/p31/600/600",
    destaque: true,
  },
  {
    id: 32,
    nome: "Peneira de Bambu",
    categoriaId: 7,
    produtorId: 7,
    descricao: "Peneira tradicional em bambu rachado, trama fina. Para farinha, grãos e uso culinário em geral. 35cm.",
    preco: 32.00,
    foto: "https://picsum.photos/seed/p32/600/600",
  },
  {
    id: 33,
    nome: "Tapete de Fibra de Sisal",
    categoriaId: 7,
    produtorId: 7,
    descricao: "Tapete rústico em sisal natural. Resistente, ecológico e antiderrapante. 60x90cm.",
    preco: 110.00,
    foto: "https://picsum.photos/seed/p33/600/600",
  },
  {
    id: 34,
    nome: "Cabide de Madeira Rústico",
    categoriaId: 7,
    produtorId: 7,
    descricao: "Cabide feito de galho de árvore com 3 ganchos em madeira torneada. Para parede ou porta. 40cm.",
    preco: 39.00,
    foto: "https://picsum.photos/seed/p34/600/600",
  },
  {
    id: 35,
    nome: "Porta-Temperos de Bambu",
    categoriaId: 7,
    produtorId: 7,
    descricao: "Organizador de bancada para 6 potes de tempero. Feito com bambu maciço lixado e envernizado. 30cm.",
    preco: 55.00,
    foto: "https://picsum.photos/seed/p35/600/600",
  },

  /* ── 8. INFANTIL E PRESENTES ─────────────────────────────── */
  {
    id: 36,
    nome: "Boneca Abayomi",
    categoriaId: 8,
    produtorId: 8,
    descricao: "Boneca afrobrasileira confeccionada com pano 100% algodão sem costura, seguindo a tradição Abayomi. 20cm.",
    preco: 35.00,
    foto: "https://picsum.photos/seed/p36/600/600",
    destaque: true,
  },
  {
    id: 37,
    nome: "Chocalho de Sementes",
    categoriaId: 8,
    produtorId: 8,
    descricao: "Chocalho artesanal em cabaça com sementes de coco. Som suave e natural, seguro para bebês a partir de 6 meses.",
    preco: 22.00,
    foto: "https://picsum.photos/seed/p37/600/600",
  },
  {
    id: 38,
    nome: "Kit Presente Bebê Quilombo",
    categoriaId: 8,
    produtorId: 8,
    descricao: "Kit com boneca abayomi, chocalho de sementes e móbile de palha em caixa kraft decorada. Presente memorável.",
    preco: 90.00,
    foto: "https://picsum.photos/seed/p38/600/600",
    destaque: true,
  },
  {
    id: 39,
    nome: "Livreto Ilustrado do Cerrado",
    categoriaId: 8,
    produtorId: 8,
    descricao: "Livreto colorido para crianças com histórias e ilustrações sobre plantas e animais do cerrado. 24 páginas.",
    preco: 18.00,
    foto: "https://picsum.photos/seed/p39/600/600",
  },
  {
    id: 40,
    nome: "Porta-Lápis de Cabaça",
    categoriaId: 8,
    produtorId: 8,
    descricao: "Porta-lápis/pincel feito de cabaça natural, pintado com motivos quilombolas. Presente criativo e sustentável.",
    preco: 27.00,
    foto: "https://picsum.photos/seed/p40/600/600",
  },
];

/* ============================================================
   FUNÇÕES AUXILIARES
   — Centralizam o acesso aos dados para facilitar substituição
     por chamadas de API no futuro —
   ============================================================ */

/**
 * Retorna todos os produtores.
 * @returns {Array}
 */
function getProdutores() {
  return PRODUTORES;
}

/**
 * Retorna um produtor pelo ID.
 * @param {number} id
 * @returns {Object|undefined}
 */
function getProdutorById(id) {
  return PRODUTORES.find((p) => p.id === Number(id));
}

/**
 * Retorna todas as categorias.
 * @returns {Array}
 */
function getCategorias() {
  return CATEGORIAS;
}

/**
 * Retorna uma categoria pelo ID.
 * @param {number} id
 * @returns {Object|undefined}
 */
function getCategoriaById(id) {
  return CATEGORIAS.find((c) => c.id === Number(id));
}

/**
 * Retorna todos os produtos, opcionalmente filtrados.
 * @param {Object} filtros — { categoriaId, produtorId, busca }
 * @returns {Array}
 */
function getProdutos(filtros = {}) {
  let lista = [...PRODUTOS];

  if (filtros.categoriaId) {
    lista = lista.filter((p) => p.categoriaId === Number(filtros.categoriaId));
  }

  if (filtros.produtorId) {
    lista = lista.filter((p) => p.produtorId === Number(filtros.produtorId));
  }

  if (filtros.busca) {
    const termo = filtros.busca.toLowerCase();
    lista = lista.filter(
      (p) =>
        p.nome.toLowerCase().includes(termo) ||
        p.descricao.toLowerCase().includes(termo)
    );
  }

  return lista;
}

/**
 * Retorna os produtos em destaque.
 * @returns {Array}
 */
function getProdutosDestaque() {
  return PRODUTOS.filter((p) => p.destaque);
}
