// ===== DADOS DO CARDÁPIO =====
const pratos = [
    // Entradas
    {
        id: 1,
        nome: "Bruschetta Tradicional",
        descricao: "Pão italiano grelhado com tomate fresco, manjericão e azeite de oliva extra virgem.",
        descricaoCompleta: "Nossa bruschetta é preparada com pão italiano artesanal grelhado no ponto perfeito, coberto com tomates frescos da estação, manjericão orgânico e azeite de oliva extra virgem importado da Itália. Um clássico que nunca sai de moda!",
        categoria: "entradas",
        imagem: "https://miarecipes.com/wp-content/uploads/2024/07/BURRATA-BRUSCHETTA.jpg.webp"
    },
    {
        id: 2,
        nome: "Carpaccio de Carne",
        descricao: "Fatias finas de carne crua temperada com azeite, limão, rúcula e parmesão.",
        descricaoCompleta: "Carpaccio preparado com carne nobre cortada em fatias extremamente finas, temperado com azeite de oliva, suco de limão siciliano, rúcula fresca e lascas de parmesão reggiano. Uma entrada sofisticada e saborosa.",
        categoria: "entradas",
        imagem: "https://gastronomiacarioca.zonasul.com.br/wp-content/uploads/2022/01/carpaccio_carne_zona_sul_destaque.jpg"
    },
    {
        id: 3,
        nome: "Antipasto Italiano",
        descricao: "Seleção de queijos, presunto, azeitonas e vegetais em conserva.",
        descricaoCompleta: "Uma generosa seleção dos melhores produtos italianos: queijos artesanais, presunto de Parma, salame italiano, azeitonas verdes e pretas, tomates secos e berinjela em conserva. Perfeito para compartilhar!",
        categoria: "entradas",
        imagem: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Antipasto_all%27italiana.jpg"
    },
    {
        id: 19,
        nome: "Caprese Salad",
        descricao: "Salada italiana com tomate, mussarela de búfala, manjericão e azeite.",
        descricaoCompleta: "Salada caprese tradicional preparada com tomates frescos da estação, mussarela de búfala cremosa, folhas de manjericão fresco e azeite de oliva extra virgem. Um prato leve e refrescante que celebra os sabores simples e autênticos da Itália.",
        categoria: "entradas",
        imagem: "https://guiadacozinha.com.br/wp-content/uploads/2005/01/salada-caprese.webp"
    },
    {
        id: 20,
        nome: "Prosciutto e Melão",
        descricao: "Presunto de Parma com melão fresco e rúcula.",
        descricaoCompleta: "Combinação clássica italiana: fatias finas de presunto de Parma servidas com melão fresco e rúcula. Um contraste perfeito entre o salgado e o doce, uma entrada elegante e sofisticada.",
        categoria: "entradas",
        imagem: "https://staticcookist.akamaized.net/wp-content/uploads/sites/21/2022/08/Prosciutto-e-melone-foto-finale-1-1659435444128.jpg"
    },
    {
        id: 21,
        nome: "Polenta Frita",
        descricao: "Polenta frita crocante servida com queijo gorgonzola derretido.",
        descricaoCompleta: "Polenta cremosa frita até ficar dourada e crocante por fora, servida com queijo gorgonzola derretido e mel. Uma entrada reconfortante que combina texturas e sabores únicos da culinária italiana do norte.",
        categoria: "entradas",
        imagem: "https://receitatodahora.com.br/wp-content/uploads/2024/10/polenta-frita-2709.jpg"
    },
    
    // Pratos Principais
    {
        id: 4,
        nome: "Spaghetti Carbonara",
        descricao: "Massa italiana com bacon, ovos, queijo parmesão e pimenta do reino.",
        descricaoCompleta: "Spaghetti al dente preparado com a tradicional receita romana: guanciale crocante, ovos frescos, queijo pecorino romano e pimenta preta moída na hora. Um prato cremoso e irresistível que representa a essência da culinária italiana.",
        categoria: "pratos-principais",
        imagem: "https://www.estadao.com.br/resizer/Io-v_6tX-1YNYWiyucjC-BN2ctw=/arc-anglerfish-arc2-prod-estadao/public/T26A3HUNCJLQXPS3N45ABM6KTM.jpg"
    },
    {
        id: 5,
        nome: "Risotto de Camarão",
        descricao: "Arroz arbóreo cremoso com camarões frescos e ervas aromáticas.",
        descricaoCompleta: "Risotto preparado com arroz arbóreo italiano, cozido lentamente em caldo de peixe caseiro, acompanhado de camarões frescos grelhados, ervas aromáticas e finalizado com manteiga e parmesão. Um prato requintado e saboroso.",
        categoria: "pratos-principais",
        imagem: "https://s2-receitas.glbimg.com/KWpGf7SHzNbPSab_Z3fmhDOGCmo=/0x0:1080x608/924x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/bs/2022/A/5/RQBWn4SlyzO0JWxYflwg/capa-materia-gshow-102-.png"
    },
    {
        id: 6,
        nome: "Penne ao Pesto",
        descricao: "Massa penne com molho pesto de manjericão fresco, pinoli e parmesão.",
        descricaoCompleta: "Penne al dente com nosso pesto artesanal preparado com manjericão fresco, pinoli tostados, alho, azeite de oliva extra virgem e parmesão reggiano. Um prato vegetariano cheio de sabor e frescor.",
        categoria: "pratos-principais",
        imagem: "https://s2.glbimg.com/CK0xZqmrDSqkclItM9HZYqGxxqA=/top/smart/e.glbimg.com/og/ed/f/original/2019/04/09/penne_ao_pesto_genoves.jpg"
    },
    {
        id: 7,
        nome: "Osso Buco",
        descricao: "Perna de vitela cozida lentamente com legumes e vinho branco.",
        descricaoCompleta: "Tradicional prato milanês preparado com perna de vitela cozida lentamente em vinho branco, acompanhada de legumes frescos e servida com risotto milanês. Um prato que derrete na boca e representa a tradição italiana.",
        categoria: "pratos-principais",
        imagem: "https://espaconatelie.com.br/wp-content/uploads/2024/07/Ossobuco.jpg"
    },
    {
        id: 8,
        nome: "Pizza Margherita",
        descricao: "Pizza clássica com molho de tomate, mussarela e manjericão fresco.",
        descricaoCompleta: "Nossa pizza Margherita é preparada com massa artesanal fermentada por 48 horas, molho de tomate italiano, mussarela de búfala e manjericão fresco. Assada em forno a lenha no estilo napolitano. Simplicidade e sabor autêntico!",
        categoria: "pratos-principais",
        imagem: "https://classic.exame.com/wp-content/uploads/2022/09/Pizza-Katzo_Margherita_FAT_8626.jpg?quality=70&strip=info"
    },
    {
        id: 9,
        nome: "Lasanha à Bolonhesa",
        descricao: "Camadas de massa, molho bolonhesa, queijo e bechamel gratinado.",
        descricaoCompleta: "Lasanha preparada com massa fresca, molho bolonhesa caseiro cozido por horas, camadas de queijo mussarela e molho bechamel cremoso, finalizada com parmesão e gratinada no forno. Um clássico italiano reconfortante.",
        categoria: "pratos-principais",
        imagem: "https://cdn.oceanserver.com.br/lojas/beleaf-sp/uploads_produto/lasanha-vegetal-incrivel-68530d9a69c00.jpg"
    },
    
    // Bebidas
    {
        id: 10,
        nome: "Vinho Tinto Chianti",
        descricao: "Vinho tinto italiano da região da Toscana, corpo médio.",
        descricaoCompleta: "Chianti Classico DOCG da região da Toscana, com notas de frutas vermelhas, especiarias e taninos suaves. Perfeito para acompanhar massas e carnes. Servido em taça adequada para realçar seus aromas.",
        categoria: "bebidas",
        imagem: "https://www.portoaporto.com.br/blog/wp-content/uploads/2024/08/vinho-chianti-toscana_3-1400px.jpg"
    },
    {
        id: 11,
        nome: "Vinho Branco Pinot Grigio",
        descricao: "Vinho branco italiano leve e refrescante.",
        descricaoCompleta: "Pinot Grigio do Veneto, um vinho branco seco e refrescante com notas cítricas e minerais. Ideal para acompanhar frutos do mar, risottos e pratos leves. Temperatura de serviço perfeita.",
        categoria: "bebidas",
        imagem: "https://www.wine.com.br/winepedia/wp-content/uploads/2015/01/Vinhos-brancos.jpg"
    },
    {
        id: 12,
        nome: "Limonada Italiana",
        descricao: "Limonada fresca com limão siciliano e hortelã.",
        descricaoCompleta: "Limonada preparada com limões sicilianos frescos, hortelã e um toque especial de água com gás. Refrescante e perfeita para qualquer momento da refeição.",
        categoria: "bebidas",
        imagem: "https://receitason.com/wp-content/uploads/2022/11/soda-italiana-1024x683.jpg"
    },
    {
        id: 13,
        nome: "Espresso Italiano",
        descricao: "Café espresso autêntico servido no estilo italiano.",
        descricaoCompleta: "Espresso preparado com grãos italianos selecionados, moídos na hora e extraído na temperatura perfeita. Servido em xícara pré-aquecida para manter o sabor e aroma. Acompanha um biscoito italiano.",
        categoria: "bebidas",
        imagem: "https://highrisecoffeeroasters.com/cdn/shop/products/Espresso_Blend_-_high_rise_coffee_roasters_legendary_espresso_1024x1024.jpg?v=1496174751"
    },
    {
        id: 33,
        nome: "Cerveja Peroni",
        descricao: "Cerveja italiana premium gelada, servida em garrafa ou chopp.",
        descricaoCompleta: "Peroni Nastro Azzurro, a cerveja italiana mais conhecida mundialmente. Uma lager premium refrescante e leve, perfeita para acompanhar pizzas e massas. Servida gelada em garrafa de 355ml ou chopp artesanal.",
        categoria: "bebidas",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_809614-MLB81919674396_012025-O.webp"
    },
    {
        id: 34,
        nome: "Cerveja Artesanal IPA",
        descricao: "Cerveja artesanal IPA com notas cítricas e amargas.",
        descricaoCompleta: "Cerveja artesanal estilo IPA (India Pale Ale) com lúpulo aromático, notas cítricas e amargor equilibrado. Perfeita para quem aprecia cervejas com personalidade. Servida em copo adequado para realçar os aromas.",
        categoria: "bebidas",
        imagem: "https://cdn.awsli.com.br/2500x2500/1550/1550750/produto/59070435/cerveja_ipa2-99qwx04hfg.png"
    },
    {
        id: 35,
        nome: "Coca-Cola",
        descricao: "Refrigerante Coca-Cola gelado, servido em lata ou copo.",
        descricaoCompleta: "Coca-Cola gelada, o refrigerante clássico que combina perfeitamente com qualquer refeição. Servida em lata de 350ml ou copo com gelo. Refrescante e gelada!",
        categoria: "bebidas",
        imagem: "https://lojasmel1.vtexassets.com/arquivos/ids/208512-800-800?v=638363589852530000&width=800&height=800&aspect=true"
    },
    {
        id: 36,
        nome: "Guaraná Antarctica",
        descricao: "Refrigerante Guaraná Antarctica gelado, servido em lata ou copo.",
        descricaoCompleta: "Guaraná Antarctica gelado, o sabor brasileiro que todos adoram. Servido em lata de 350ml ou copo com gelo. Refrescante e doce, perfeito para acompanhar pizzas e massas.",
        categoria: "bebidas",
        imagem: "https://acdn-us.mitiendanube.com/stores/001/043/810/products/07bc3c492e0b976d1576264c8df5b505-4cd58136e2b08ce53c17619256396542-1024-1024.webp"
    },
    {
        id: 37,
        nome: "Sprite",
        descricao: "Refrigerante Sprite gelado, limão e lima, servido em lata ou copo.",
        descricaoCompleta: "Sprite gelado, o refrigerante de limão e lima que refresca. Servido em lata de 350ml ou copo com gelo. Perfeito para quem prefere sabores cítricos e refrescantes.",
        categoria: "bebidas",
        imagem: "https://thumbs.dreamstime.com/b/garrafa-de-vidro-verde-sprite-sobre-mesa-no-caf%C3%A9-tropical-tanz%C3%A2nia-zanzibar-dezembro-o-%C3%A9-um-famoso-refrigerante-aromatizado-213455265.jpg"
    },
    
    // Sobremesas
    {
        id: 14,
        nome: "Tiramisu",
        descricao: "Sobremesa italiana com café, mascarpone e cacau em pó.",
        descricaoCompleta: "Tiramisu tradicional preparado com biscoitos savoiardi embebidos em café espresso, creme de mascarpone fresco, ovos e açúcar, finalizado com cacau em pó amargo. Uma sobremesa cremosa e irresistível que representa a doçura italiana.",
        categoria: "sobremesas",
        imagem: "https://italianismo.com.br/wp-content/uploads/2020/11/Tiramisu%CC%80.jpg"
    },
    {
        id: 15,
        nome: "Panna Cotta",
        descricao: "Sobremesa cremosa com calda de frutas vermelhas.",
        descricaoCompleta: "Panna cotta preparada com creme de leite fresco, baunilha e gelatina, servida com calda de frutas vermelhas frescas. Uma sobremesa delicada e elegante que derrete na boca.",
        categoria: "sobremesas",
        imagem: "https://www.comidaereceitas.com.br/wp-content/uploads/2011/08/panna-cotta-gourmet-com-molho-de-framboesa-780x520.jpg"
    },
    {
        id: 16,
        nome: "Cannoli Siciliano",
        descricao: "Cannoli crocante recheado com creme de ricota e chocolate.",
        descricaoCompleta: "Cannoli tradicional da Sicília: massa crocante frita e recheada com creme de ricota doce, pedaços de chocolate e pistache. Uma experiência autêntica da doçura siciliana.",
        categoria: "sobremesas",
        imagem: "https://bresca.es/wp-content/uploads/2023/03/canollo-sicialiano-bresca-plato.jpg"
    },
    {
        id: 17,
        nome: "Gelato Artesanal",
        descricao: "Sorvete italiano artesanal com sabores tradicionais.",
        descricaoCompleta: "Gelato artesanal preparado diariamente com ingredientes frescos. Escolha entre os sabores: stracciatella, pistache, limão siciliano, chocolate belga ou baunilha bourbon. Cremoso e autêntico como na Itália!",
        categoria: "sobremesas",
        imagem: "https://www.estadao.com.br/resizer/v2/XRGLCCVMHBEQLOLZQ2V6JWHNSI.jpeg?quality=80&auth=d1a4c6b4dbd8b7bc1c813c86a272ece17cb474ee84b5b2c1616e8a588358df52&width=1075&height=527&focal=3440,1410"
    },
    {
        id: 29,
        nome: "Panna Cotta de Chocolate",
        descricao: "Panna cotta cremosa com chocolate belga e calda de caramelo.",
        descricaoCompleta: "Panna cotta preparada com creme de leite fresco, chocolate belga derretido e baunilha, servida com calda de caramelo caseira e raspas de chocolate. Uma sobremesa indulgente e sofisticada que combina cremosidade e doçura.",
        categoria: "sobremesas",
        imagem: "https://treksandbites.com/wp-content/uploads/2024/01/IMG_1374.jpeg"
    },
    {
        id: 32,
        nome: "Affogato al Caffè",
        descricao: "Gelato de baunilha com espresso italiano quente derramado por cima.",
        descricaoCompleta: "Gelato artesanal de baunilha servido em taça, com um shot de espresso italiano quente derramado por cima. O contraste entre o gelado e o quente cria uma experiência única. Acompanha biscoitos amaretti. Simplesmente perfeito!",
        categoria: "sobremesas",
        imagem: "https://walkingthroughlavenderfields.com/wp-content/uploads/2022/08/vegan-affogato-al-cafe-06.jpeg"
    },
    {
        id: 18,
        nome: "Gnocchi ao Molho de Tomate",
        descricao: "Gnocchi caseiro com molho de tomate fresco, manjericão e queijo parmesão.",
        descricaoCompleta: "Nossos gnocchi são feitos artesanalmente com batata e farinha, resultando em uma textura macia e delicada. Servidos com molho de tomate fresco preparado diariamente, folhas de manjericão fresco e queijo parmesão reggiano ralado na hora. Um prato que representa a tradição italiana em cada garfada!",
        categoria: "pratos-principais",
        imagem: "https://blog-obahortifruti.redeoba.com.br/wp-content/uploads/2021/01/nhoque-de-batata.jpg"
    },
    {
        id: 23,
        nome: "Fettuccine Alfredo",
        descricao: "Massa fettuccine com molho cremoso de manteiga, parmesão e noz-moscada.",
        descricaoCompleta: "Fettuccine al dente com o clássico molho Alfredo: manteiga derretida, queijo parmesão reggiano ralado na hora, creme de leite fresco e um toque de noz-moscada. Um prato cremoso e indulgente que derrete na boca.",
        categoria: "pratos-principais",
        imagem: "https://www.receiteria.com.br/wp-content/uploads/fettuccine-alfredo-rotated.jpeg"
    },
    {
        id: 24,
        nome: "Penne Arrabbiata",
        descricao: "Penne com molho picante de tomate, alho e pimenta calabresa.",
        descricaoCompleta: "Penne al dente com molho arrabbiata autêntico: tomates frescos, alho, azeite de oliva e pimenta calabresa. Um prato com personalidade, picante e saboroso, perfeito para quem gosta de sabores intensos.",
        categoria: "pratos-principais",
        imagem: "https://www.giallozafferano.com.br/images/5-595/Penne-all-Arrabbiata_1200x800.jpg"
    },
    {
        id: 25,
        nome: "Ravioli de Ricota e Espinafre",
        descricao: "Ravioli recheado com ricota fresca e espinafre, ao molho de manteiga e sálvia.",
        descricaoCompleta: "Ravioli artesanal recheado com ricota fresca cremosa e espinafre, servido com molho delicado de manteiga derretida e folhas de sálvia fritas. Um prato vegetariano sofisticado que celebra os sabores frescos e naturais.",
        categoria: "pratos-principais",
        imagem: "https://rana-cdn.thron.com/delivery/public/image/rana/6d9384ea-9471-4bc7-87e1-9e8ab8fd0fca/gg3i3t/std/0x0/RANA_EASTER_0196-M.jpg"
    },
    {
        id: 26,
        nome: "Frango Parmigiana",
        descricao: "Peito de frango empanado com molho de tomate e queijo mussarela gratinado.",
        descricaoCompleta: "Peito de frango suculento empanado e frito até ficar dourado, coberto com molho de tomate caseiro e queijo mussarela derretido, gratinado no forno. Servido com espaguete ao alho e óleo. Um prato reconfortante e saboroso.",
        categoria: "pratos-principais",
        imagem: "https://receitatodahora.com.br/wp-content/uploads/2023/03/frango-a-parmegiana-27-02.jpg"
    },
    {
        id: 27,
        nome: "Risotto de Funghi Porcini",
        descricao: "Risotto cremoso com funghi porcini frescos e queijo parmesão.",
        descricaoCompleta: "Risotto preparado com arroz arbóreo italiano, cozido lentamente em caldo de legumes caseiro, com funghi porcini frescos, finalizado com manteiga, parmesão reggiano e um toque de trufa. Um prato elegante e aromático.",
        categoria: "pratos-principais",
        imagem: "https://www.giallozafferano.com.br/images/224-22489/risotto-ai-funghi_1200x800.jpg"
    },
];

// ===== VARIÁVEIS GLOBAIS =====
let categoriaAtual = 'todos';
let pratosFiltrados = [...pratos];

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    inicializarCardapio();
    inicializarFiltros();
    inicializarModal();
    inicializarFormulario();
    inicializarMenu();
    inicializarTema();
    inicializarBusca();
    inicializarScrollSuave();
    inicializarHeaderScroll();
    inicializarSlider();
});

// ===== CARDÁPIO DINÂMICO =====
function inicializarCardapio() {
    renderizarPratos(pratos);
}

function renderizarPratos(listaPratos) {
    const grid = document.getElementById('cardapio-grid');
    
    if (listaPratos.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 2rem; color: var(--text-light);">Nenhum prato encontrado.</p>';
        return;
    }
    
    // Agrupar pratos por categoria
    const pratosPorCategoria = {};
    listaPratos.forEach(prato => {
        if (!pratosPorCategoria[prato.categoria]) {
            pratosPorCategoria[prato.categoria] = [];
        }
        pratosPorCategoria[prato.categoria].push(prato);
    });
    
    // Nomes das categorias
    const nomesCategorias = {
        'entradas': 'Entradas',
        'pratos-principais': 'Pratos Principais',
        'bebidas': 'Bebidas',
        'sobremesas': 'Sobremesas'
    };
    
    // Ordem de exibição das categorias
    const ordemCategorias = ['entradas', 'pratos-principais', 'bebidas', 'sobremesas'];
    
    // Renderizar por categoria
    let html = '';
    ordemCategorias.forEach(categoria => {
        if (pratosPorCategoria[categoria] && pratosPorCategoria[categoria].length > 0) {
            html += `
                <div class="categoria-section" data-categoria="${categoria}">
                    <h3 class="categoria-title">${nomesCategorias[categoria]}</h3>
                    <div class="categoria-grid">
                        ${pratosPorCategoria[categoria].map(prato => `
                            <div class="prato-card" data-id="${prato.id}">
                                <div class="prato-card__image">
                                    <img src="${prato.imagem}" alt="${prato.nome}" loading="lazy">
                                </div>
                                <div class="prato-card__content">
                                    <h3 class="prato-card__name">${prato.nome}</h3>
                                    <p class="prato-card__description">${prato.descricao}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
    });
    
    grid.innerHTML = html;
    
    // Adicionar event listeners aos cards
    document.querySelectorAll('.prato-card').forEach(card => {
        card.addEventListener('click', () => {
            const pratoId = parseInt(card.dataset.id);
            abrirModal(pratoId);
        });
    });
}

// ===== FILTROS =====
function inicializarFiltros() {
    const botoesFiltro = document.querySelectorAll('.filter-btn');
    
    botoesFiltro.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover classe active de todos os botões
            botoesFiltro.forEach(b => b.classList.remove('active'));
            // Adicionar classe active ao botão clicado
            btn.classList.add('active');
            
            // Filtrar pratos
            categoriaAtual = btn.dataset.filter;
            filtrarPratos(categoriaAtual);
        });
    });
}

function filtrarPratos(categoria) {
    if (categoria === 'todos') {
        pratosFiltrados = [...pratos];
    } else {
        pratosFiltrados = pratos.filter(prato => prato.categoria === categoria);
    }
    
    // Aplicar busca se houver texto no campo de busca
    const buscaTexto = document.getElementById('search-input').value.toLowerCase();
    if (buscaTexto) {
        pratosFiltrados = pratosFiltrados.filter(prato => 
            prato.nome.toLowerCase().includes(buscaTexto)
        );
    }
    
    renderizarPratos(pratosFiltrados);
}

// ===== BUSCA =====
function inicializarBusca() {
    const searchInput = document.getElementById('search-input');
    
    searchInput.addEventListener('input', (e) => {
        const buscaTexto = e.target.value.toLowerCase();
        
        if (categoriaAtual === 'todos') {
            pratosFiltrados = pratos.filter(prato => 
                prato.nome.toLowerCase().includes(buscaTexto)
            );
        } else {
            pratosFiltrados = pratos
                .filter(prato => prato.categoria === categoriaAtual)
                .filter(prato => prato.nome.toLowerCase().includes(buscaTexto));
        }
        
        renderizarPratos(pratosFiltrados);
    });
}

// ===== MODAL =====
function inicializarModal() {
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modal-close');
    
    // Fechar ao clicar no botão X
    modalClose.addEventListener('click', fecharModal);
    
    // Fechar ao clicar fora do modal
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            fecharModal();
        }
    });
    
    // Fechar com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            fecharModal();
        }
    });
}

function abrirModal(pratoId) {
    const prato = pratos.find(p => p.id === pratoId);
    if (!prato) return;
    
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    
    modalImage.src = prato.imagem;
    modalImage.alt = prato.nome;
    modalTitle.textContent = prato.nome;
    modalDescription.textContent = prato.descricaoCompleta;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function fecharModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== FORMULÁRIO DE RESERVA =====
function inicializarFormulario() {
    const form = document.getElementById('reservas-form');
    const messageDiv = document.getElementById('form-message');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validar campos
        const nome = document.getElementById('nome').value.trim();
        const data = document.getElementById('data').value;
        const horario = document.getElementById('horario').value;
        const pessoas = document.getElementById('pessoas').value;
        
        if (!nome || !data || !horario || !pessoas) {
            mostrarMensagem('Por favor, preencha todos os campos.', 'error');
            return;
        }
        
        // Validar data (não pode ser no passado)
        const dataReserva = new Date(data);
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);
        
        if (dataReserva < hoje) {
            mostrarMensagem('Por favor, selecione uma data válida.', 'error');
            return;
        }
        
        // Formatar data para exibição
        const dataFormatada = new Date(data).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
        
        // Criar mensagem para WhatsApp
        const mensagem = `🍝 *Nova Reserva - Bella Vista Ristorante*\n\n` +
            `👤 *Nome:* ${nome}\n` +
            `📅 *Data:* ${dataFormatada}\n` +
            `🕐 *Horário:* ${horario}\n` +
            `👥 *Número de Pessoas:* ${pessoas}\n\n` +
            `_Reserva solicitada através do site._`;
        
        // Codificar mensagem para URL
        const mensagemEncoded = encodeURIComponent(mensagem);
        
        // Número do WhatsApp (substitua pelo número real)
        const numeroWhatsApp = '5511999999999';
        
        // Criar URL do WhatsApp
        const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemEncoded}`;
        
        // Abrir WhatsApp em nova aba
        window.open(urlWhatsApp, '_blank');
        
        // Mostrar mensagem de sucesso
        mostrarMensagem('Redirecionando para o WhatsApp...', 'success');
        
        // Limpar formulário após 1 segundo
        setTimeout(() => {
            form.reset();
        }, 1000);
    });
}

function mostrarMensagem(texto, tipo) {
    const messageDiv = document.getElementById('form-message');
    messageDiv.textContent = texto;
    messageDiv.className = `form__message ${tipo}`;
    
    // Remover mensagem após 5 segundos
    setTimeout(() => {
        messageDiv.classList.remove('success', 'error');
        messageDiv.textContent = '';
    }, 5000);
}

// ===== MENU RESPONSIVO =====
function inicializarMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Atualizar link ativo ao scroll
    window.addEventListener('scroll', atualizarLinkAtivo);
}

function atualizarLinkAtivo() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav__link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== TEMA ESCURO/CLARO =====
function inicializarTema() {
    const themeToggle = document.getElementById('theme-toggle');
    const temaAtual = localStorage.getItem('tema') || 'light';
    
    // Aplicar tema salvo
    document.documentElement.setAttribute('data-theme', temaAtual);
    atualizarIconeTema(temaAtual);
    
    themeToggle.addEventListener('click', () => {
        const temaAtual = document.documentElement.getAttribute('data-theme');
        const novoTema = temaAtual === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', novoTema);
        localStorage.setItem('tema', novoTema);
        atualizarIconeTema(novoTema);
    });
}

function atualizarIconeTema(tema) {
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.textContent = tema === 'dark' ? '☀️' : '🌙';
}

// ===== SCROLL SUAVE =====
function inicializarScrollSuave() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Ignorar links vazios
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== HEADER SCROLL EFFECT =====
function inicializarHeaderScroll() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
            header.style.height = '70px';
            
            if (currentScroll > lastScroll && currentScroll > 200) {
                // Scrolling down
                header.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                header.style.transform = 'translateY(0)';
            }
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            header.style.height = '80px';
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
}

// ===== SLIDER DO BANNER =====
function inicializarSlider() {
    const slides = document.querySelectorAll('.home__slide');
    const indicators = document.querySelectorAll('.home__indicator');
    const slider = document.querySelector('.home__slider');
    let currentSlide = 0;
    let slideInterval;
    let isPaused = false;
    
    // Função para mudar slide manualmente
    function mudarSlide(index) {
        // Remover classe active de todos
        slides.forEach(slide => slide.classList.remove('home__slide--active'));
        indicators.forEach(indicator => indicator.classList.remove('home__indicator--active'));
        
        // Adicionar classe active ao slide atual
        currentSlide = index;
        slides[currentSlide].classList.add('home__slide--active');
        indicators[currentSlide].classList.add('home__indicator--active');
    }
    
    // Adicionar event listeners aos indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            mudarSlide(index);
            reiniciarIntervalo();
        });
    });
    
    // Função para reiniciar o intervalo automático
    function reiniciarIntervalo() {
        clearInterval(slideInterval);
        if (!isPaused) {
            slideInterval = setInterval(() => {
                currentSlide = (currentSlide + 1) % slides.length;
                mudarSlide(currentSlide);
            }, 5000);
        }
    }
    
    // Iniciar com o primeiro slide ativo
    mudarSlide(0);
    
    // Iniciar intervalo automático
    reiniciarIntervalo();
    
    // Pausar animação ao passar o mouse
    const homeSection = document.getElementById('home');
    homeSection.addEventListener('mouseenter', () => {
        isPaused = true;
        clearInterval(slideInterval);
        // Pausar animações CSS
        slider.style.animationPlayState = 'paused';
    });
    
    homeSection.addEventListener('mouseleave', () => {
        isPaused = false;
        // Retomar animações CSS
        slider.style.animationPlayState = 'running';
        reiniciarIntervalo();
    });
}

