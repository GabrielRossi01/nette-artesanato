/**
 * Conteúdo do site: único lugar para editar textos, planos, prazos e contatos.
 * Extraído de prototipo/index.html. Sem preços no site: tudo é orçamento sob consulta (decisão da cliente).
 * Entregas só em São Paulo, sem envio pelos Correios. Não usar "lembrancinhas", "presentes", "aniversário",
 * "casamento" nem "chá de bebê" (termos removidos a pedido da cliente).
 *
 * Títulos com uma palavra em itálico usam o formato "antes *itálico* depois" (ver components/Rich.tsx).
 */

export const contact = {
  whatsappNumber: "5511984018083",
  whatsappDisplay: "(11) 98401-8083",
  whatsappUrl: "https://wa.me/5511984018083",
  instagramHandle: "@nette_artesanato",
  instagramUrl: "https://instagram.com/nette_artesanato",
  instagramDmUrl: "https://ig.me/m/nette_artesanato",
  email: "josinete2903@gmail.com",
  location: "São Paulo, SP",
} as const;

export const site = {
  name: "Nette Artesanato",
  shortName: "nette",
  owner: "Josinete De Oliveira Rossi",
  ownerRole: "designer e artista floral",
  title: "Nette Artesanato | Guirlandas e arranjos de flores em São Paulo",
  description:
    "Guirlandas de Natal, arranjos de flores frescas, realistas e secas e assinatura floral, feitos à mão em São Paulo desde 2012. Peça seu orçamento pelo WhatsApp.",
  /** termos que as pessoas buscam; manter alinhado com o conteúdo (sem os termos removidos a pedido da cliente) */
  keywords: [
    "Nette Artesanato",
    "guirlanda de Natal",
    "guirlanda artesanal",
    "guirlanda de porta",
    "arranjos de flores São Paulo",
    "arranjo de flores secas",
    "flores realistas",
    "flores artificiais realistas",
    "assinatura de flores",
    "assinatura floral São Paulo",
    "flores frescas para empresas",
    "decoração de Páscoa",
    "decoração de Festa Junina",
    "Dia das Mães",
    "artesanato feito à mão",
  ],
  foundingYear: "2012",
  phoneE164: "+5511984018083",
  motto: "Personalizando os seus sonhos.",
} as const;

export const nav = {
  brandLabel: "Nette Artesanato, início",
  links: [
    { href: "#colecoes", label: "Coleções" },
    { href: "#arranjos", label: "Arranjos" },
    { href: "#assinatura", label: "Assinatura floral" },
    { href: "#calendario", label: "Prazos" },
    { href: "#galeria", label: "Galeria" },
    { href: "#cuidados", label: "Cuidados" },
    { href: "#sobre", label: "Sobre" },
    { href: "#faq", label: "Perguntas" },
  ],
  /** desktop: dois menus que expandem o cabeçalho (mega menu) + links diretos */
  mega: [
    {
      key: "pecas",
      label: "Peças",
      eyebrow: "O que a Nette faz",
      items: [
        { icon: "natal", title: "Natal", text: "Guirlandas, porta e mesa posta", href: "#destaque" },
        { icon: "realistas", title: "Flores realistas", text: "Arranjos que duram o ano todo", href: "#arranjos" },
        { icon: "pascoa", title: "Páscoa", text: "Cestas, coelhos e enfeites", href: "#colecoes" },
        { icon: "secas", title: "Flores secas", text: "Textura e tons naturais", href: "#arranjos" },
        { icon: "junina", title: "Festa Junina", text: "Bandeirinhas e mesa da festa", href: "#colecoes" },
        { icon: "personalizados", title: "Personalizados", text: "Do jeito que você imaginar", href: "#colecoes" },
      ],
      feature: {
        image: { src: "/img/guirlanda-natal-menu.webp", alt: "Guirlanda de Natal com laço xadrez", width: 221, height: 240 },
        title: "Guirlanda de Natal",
        text: "43 × 50 cm, feita à mão",
        link: { label: "Ver a peça", href: "#destaque" },
      },
      strip: {
        lead: "Orçamento sob consulta:",
        text: "entregas apenas em São Paulo.",
        link: { label: "Ver prazos", href: "#calendario" },
        cta: "Encomendar",
      },
    },
    {
      key: "assinatura",
      label: "Assinatura",
      eyebrow: "Assinatura floral",
      items: [
        { icon: "processo", title: "Como funciona", text: "Do pedido à primeira entrega", href: "#processo" },
        { icon: "vasos", title: "Vasos e comodato", text: "Vidro, tamanhos M e G", href: "#vasos" },
        { icon: "orcamento", title: "Como contratar", text: "Orçamento sob consulta", href: "#planos" },
        { icon: "pagamento", title: "Pagamento", text: "Pix ou transferência, 50% + 50%", href: "#pagamento" },
        { icon: "prazos", title: "Prazos", text: "Calendário de encomendas", href: "#calendario" },
        { icon: "cuidados", title: "Cuidados", text: "Flores frescas por mais tempo", href: "#cuidados" },
      ],
      feature: {
        image: { src: "/img/arranjo-gloriosa-menu.webp", alt: "Gloriosas vermelhas em vaso de vidro alto", width: 198, height: 240 },
        title: "Flores frescas",
        text: "Com hora marcada, em casa ou na empresa",
        link: { label: "Ver a assinatura", href: "#assinatura" },
      },
      strip: {
        lead: "Frete grátis em São Paulo",
        text: "para as assinaturas.",
        link: { label: "Falar no WhatsApp", href: "whatsapp" },
        cta: "Quero assinar",
        preset: "Assinatura floral|",
      },
    },
  ],
  direct: [
    { href: "#galeria", label: "Galeria" },
    { href: "#sobre", label: "Sobre" },
    { href: "#faq", label: "Perguntas" },
  ],
  cta: "Encomendar",
  menu: { label: "Menu", open: "Abrir menu", close: "Fechar menu", whatsapp: "WhatsApp", instagram: "Instagram" },
  themeLabel: { dark: "Ativar tema escuro", light: "Ativar tema claro", toggle: "Alternar tema claro/escuro" },
} as const;

export const hero = {
  /** selo acima do título: destaque + complemento */
  badge: { tag: "Feito à mão", text: "Artesanato e flores em São Paulo" },
  /** cada item é uma linha do h1; a palavra entre * fica em itálico */
  lines: ["Uma peça feita", "à mão para *cada*", "época do ano"],
  lead: "Guirlandas, decoração e peças personalizadas para cada data do ano, arranjos de flores realistas e secas, e assinaturas de flores frescas para a sua casa ou empresa. Tudo criado à mão pela Nette, em São Paulo.",
  ctaPrimary: "Encomendar pelo direct",
  ctaSecondary: { label: "Ver coleções", href: "#colecoes" },
} as const;

/**
 * Marquee duplo logo abaixo do hero (duas faixas cruzadas, em sentidos opostos).
 * A palavra entre * fica em itálico (Instrument Serif).
 */
export const ticker = {
  /** faixa azul: o que a Nette faz, por época */
  seasons: ["Natal", "*Páscoa*", "Festa Junina", "*Dia das Mães*", "Flores realistas", "*Flores secas*", "Personalizados"],
  /** faixa grafite: como ela trabalha */
  promises: [
    "Feito à mão, *uma a uma*",
    "Flores frescas *por assinatura*",
    "Orçamento *sob consulta*",
    "Entregas em *São Paulo*",
    "*Personalizando* os seus sonhos",
  ],
} as const;

export type Tone = "blue" | "rose" | "sage" | "sand";

export const collections = {
  eyebrow: "Coleções",
  title: "O ano inteiro tem *motivo* para decorar.",
  lead: "Cada época ganha uma coleção nova. Escolha a sua ou peça algo feito só para você.",
  hint: "Passe o mouse sobre uma coleção",
  prevLabel: "Coleção anterior",
  nextLabel: "Próxima coleção",
  /** capas ilustradas (960×1200, WebP com cantos transparentes); o título e o mês já estão desenhados nelas */
  items: [
    {
      href: "#destaque",
      title: "Natal",
      month: "Dez",
      text: "Guirlandas, enfeites de porta e mesa posta.",
      image: { src: "/img/colecao-natal.webp", alt: "Capa da Coleção de Natal 2026 da Nette: guirlanda verde com laço xadrez vermelho", width: 960, height: 1200 },
    },
    {
      href: "#calendario",
      title: "Páscoa",
      month: "Mar",
      text: "Cestas, coelhos e enfeites personalizados.",
      image: { src: "/img/colecao-pascoa.webp", alt: "Capa da Coleção de Páscoa 2027 da Nette: três ovos decorados com listras e bolinhas", width: 960, height: 1200 },
    },
    {
      href: "#calendario",
      title: "Festa Junina",
      month: "Jun",
      text: "Bandeirinhas, enfeites de mesa e kits para a festa.",
      image: { src: "/img/colecao-junina.webp", alt: "Capa da Festa Junina 2027 da Nette: bandeirinhas coloridas e uma fogueira", width: 960, height: 1200 },
    },
    {
      href: "#contato",
      title: "Personalizados",
      month: "Sempre",
      text: "Peças sob medida para a sua data, do jeito que você imaginar.",
      image: { src: "/img/colecao-personalizados.webp", alt: "Capa dos personalizados sob medida da Nette: caixa azul com laço rosa", width: 960, height: 1200 },
    },
  ],
} as const;

export const featured = {
  eyebrow: "Em destaque · Natal 2026",
  title: "Guirlanda de Natal *feita à mão*",
  lead: "Laço xadrez com fio dourado, frutinhas vermelhas e galhos com efeito neve. Montada uma a uma, pronta para receber na porta de casa.",
  images: {
    big: { src: "/img/guirlanda-1.jpg", alt: "Guirlanda de Natal completa", width: 1200, height: 2133 },
    small: [
      { src: "/img/detalhe-laco.jpg", alt: "Detalhe do laço xadrez com fio dourado", width: 900, height: 900 },
      { src: "/img/detalhe-frutas.jpg", alt: "Detalhe das frutinhas vermelhas e galhos nevados", width: 900, height: 900 },
    ],
  },
  specs: [
    { k: "Largura", v: "43 cm" },
    { k: "Comprimento", v: "50 cm" },
    { k: "Acabamento", v: "Laço xadrez, frutinhas, neve" },
    { k: "Personalização", v: "Cores do laço sob consulta" },
  ],
  priceNote: "Orçamento sob consulta pelo direct ou WhatsApp. Respondemos no mesmo dia.",
  ctaPrimary: { label: "Quero a minha", preset: "Natal|Guirlanda" },
  ctaSecondary: { label: "Assinatura floral", href: "#assinatura" },
} as const;

/** Arranjos permanentes: flores realistas (artificiais) e flores secas */
export const arrangements = {
  eyebrow: "Arranjos permanentes",
  title: "Flores que *não murcham*.",
  lead: "Além das flores frescas, a Nette monta arranjos com flores realistas (artificiais) e com flores secas. Duas técnicas, cada uma com o seu charme, para decorar por muito mais tempo.",
  vs: "ou",
  kinds: [
    {
      key: "realistas",
      title: "Flores realistas",
      tag: "artificiais",
      text: "Flores artificiais com aparência e toque naturais, escolhidas uma a uma e montadas à mão. Mantêm a forma e a cor o ano inteiro.",
      points: ["Não precisam de água nem de luz", "Cores firmes o ano inteiro", "Ótimas para ambientes com ar-condicionado"],
      care: "Para limpar, pano seco ou secador de cabelo no ar frio.",
      images: [
        { src: "/img/flor-artificial-buque.png", alt: "Buquê de rosas realistas cor de pêssego com eucalipto, embrulhado em papel rosé", width: 444, height: 394 },
        { src: "/img/flor-artificial-rosas.png", alt: "Arranjo de rosas realistas cor de pêssego em vaso branco", width: 357, height: 360 },
      ],
      cta: { label: "Quero flores realistas", preset: "Arranjo de flores|Arranjo de flores realistas" },
    },
    {
      key: "secas",
      title: "Flores secas",
      tag: "desidratadas",
      text: "Flores e folhagens desidratadas, com textura e tons naturais. Um arranjo de verdade, com cara de natureza, que dura muito mais que as flores frescas.",
      points: ["Natural, com textura única", "Duram meses sem água", "Tons terrosos e delicados"],
      care: "Longe do sol direto e da umidade; evite apertar as pétalas.",
      images: [
        { src: "/img/flor-seca-galhos.png", alt: "Galhos secos com folhagem em vaso de vidro âmbar", width: 328, height: 285 },
        { src: "/img/flor-seca-sempre-viva.png", alt: "Flores secas brancas em hastes longas num vaso de vidro alto", width: 225, height: 467 },
      ],
      cta: { label: "Quero flores secas", preset: "Arranjo de flores|Arranjo de flores secas" },
    },
  ],
  footnote: "Os dois tipos são feitos sob encomenda, com orçamento sob consulta.",
} as const;

export const subscription = {
  eyebrow: "Assinatura floral",
  title: "Flores frescas, com *hora marcada*.",
  lead: "Arranjos exclusivos com flores e folhas da época, entregues em casa, na empresa ou na recepção, na frequência que você escolher. Vasos de vidro em comodato e frete grátis em São Paulo.",
  tag: "Flores frescas da época",
  /** composição do card: os arranjos de flores frescas (ordem = fundo → frente) */
  images: [
    { src: "/img/arranjo-eucalipto.png", alt: "Eucalipto e estrelícias em vaso de vidro verde", width: 540, height: 960 },
    { src: "/img/arranjo-gloriosa.png", alt: "Gloriosas vermelhas em vaso de vidro alto", width: 450, height: 800 },
    { src: "/img/arranjo-orquidea.png", alt: "Orquídea roxa em vaso azul", width: 328, height: 585 },
    { src: "/img/arranjo-lirios.png", alt: "Lírios amarelos e rosas brancas em vaso de vidro", width: 277, height: 430 },
    { src: "/img/arranjo-crisantemos.png", alt: "Crisântemos amarelos e roxos em vaso de vidro", width: 384, height: 431 },
    { src: "/img/arranjo-fresias.png", alt: "Arranjo baixo com frésias coloridas", width: 388, height: 368 },
    { src: "/img/arranjo-rosas.png", alt: "Rosas laranja e salmão em vaso de vidro", width: 200, height: 258 },
    { src: "/img/arranjo-suculentas.png", alt: "Suculentas em bandeja de madeira", width: 476, height: 210 },
  ],
  mini: [
    { label: "Flores da época", text: "escolhidas para cada entrega" },
    { label: "Vasos de vidro", text: "em comodato, M ou G" },
    { label: "Valor", text: "orçamento sob consulta" },
  ],
  ctaPrimary: { label: "Quero assinar", preset: "Assinatura floral|" },
  ctaSecondary: { label: "Como contratar", href: "#planos" },
} as const;

/** Assinatura sob medida: sem planos fixos por enquanto, tudo é orçamento sob consulta */
export const plans = {
  eyebrow: "Como contratar",
  title: "Uma assinatura *do seu jeito*.",
  lead: "Ainda não temos planos fixos: cada assinatura é montada para você. Conte a frequência que imagina, o espaço e o estilo, e a Nette prepara uma proposta com orçamento sob consulta.",
  budget: "Sob consulta",
  budgetNote: "orçamento personalizado, sem compromisso",
  included: [
    "Flores e folhas da época, escolhidas para cada entrega",
    "Vasos de vidro em comodato, tamanho M ou G",
    "Frequência combinada com você",
    "Frete grátis em São Paulo, com data e horário marcados",
  ],
  soft: "Composição validada com você antes de cada entrega",
  cta: { label: "Pedir meu orçamento", preset: "Assinatura floral|" },
  ctaSecondary: { label: "Falar no WhatsApp" },
  fine: "Cada arranjo é desenvolvido de forma personalizada, considerando sazonalidade, disponibilidade e escolha das espécies, além do tamanho do vaso. Por isso o valor é sempre sob consulta.",
} as const;

export const vases = {
  eyebrow: "Vasos e combinados",
  title: "Como funciona o *comodato*.",
  lead: "Regras simples para que a assinatura funcione bem para os dois lados.",
  loan: {
    title: "Vasos de vidro, tamanhos M e G",
    sizes: [
      { size: "M", label: "Vaso M" },
      { size: "G", label: "Vaso G" },
    ],
    text: "Os vasos são emprestados durante a assinatura (comodato): ficam com você e voltam para a Nette no fim do contrato, em data combinada para a retirada. A conservação dos vasos no período é responsabilidade do assinante.",
  },
  unique: {
    title: "Cada arranjo é único",
    text: "A quantidade de flores e folhagens varia conforme a proposta da composição, a sazonalidade das espécies e a personalização escolhida, por isso não há uma contagem fixa de hastes por vaso. Todo o desenvolvimento é acompanhado e validado entre você e a designer responsável.",
  },
  delivery: {
    title: "Entregas com hora marcada",
    text: "Todas as entregas têm data e horário alinhados previamente, para garantir organização e alguém disponível para receber os arranjos. Entregas apenas em São Paulo, com frete grátis.",
  },
} as const;

export const payment = {
  eyebrow: "Formas de pagamento",
  title: "Metade para *começar*, metade na primeira entrega.",
  lead: "O pagamento antecipado reserva as flores, cobre a compra dos materiais e permite começar a confecção dos arranjos, garantindo que cada composição seja feita com exclusividade e dentro da proposta escolhida.",
  methods: ["Transferência bancária", "Pix"],
  split: [
    { value: "50%", label: "na confirmação do pedido" },
    { value: "50%", label: "na primeira entrega" },
  ],
  note: "A mesma condição vale para as peças sob encomenda: 50% na confirmação, 50% na entrega.",
  image: { src: "/img/arranjo-gloriosa.png", alt: "Arranjo de gloriosas vermelhas em vaso de vidro alto", width: 450, height: 800 },
  tiles: [
    {
      title: "Para quem é",
      text: "Casas, empresas, recepções, consultórios, eventos e qualquer espaço que mereça estar sempre vivo e cheio de personalidade.",
    },
    {
      title: "Como começa",
      text: "Você conta o que imagina e escolhe o vaso, a Nette propõe a primeira composição com o orçamento, vocês validam juntas e a primeira entrega é agendada.",
    },
  ],
  careTile: {
    title: "Para durar mais",
    before: "As flores de corte pedem cuidados simples no dia a dia. Reunimos todos em ",
    link: { label: "Cuidados com as flores", href: "#cuidados" },
    after: ".",
  },
} as const;

export type CalEventKind = "open" | "last" | "ship" | "date";
export type CalKey = "natal" | "pascoa" | "maes" | "junina";

export const deadlines = {
  eyebrow: "Prazos de encomenda",
  title: "Cada época tem o seu *último dia*.",
  lead: "Peça feita à mão leva tempo. Veja até quando dá para encomendar e quando as entregas saem.",
  tabsLabel: "Época",
  legend: [
    { kind: "open", label: "Encomendas abertas" },
    { kind: "last", label: "Último dia para pedir" },
    { kind: "ship", label: "Entregas e retiradas" },
    { kind: "date", label: "A data" },
  ] as { kind: CalEventKind; label: string }[],
  weekdays: ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"],
  note: "Datas de exemplo, a confirmar com a Nette. Pedidos depois do último dia entram em lista de espera.",
  /** datas de exemplo; m é 0-based (0 = janeiro) */
  calendars: [
    {
      key: "natal",
      tab: "Natal · Dez 2026",
      y: 2026,
      m: 11,
      title: "Dezembro 2026",
      ev: [
        { a: 1, b: 14, c: "open", t: "Encomendas de Natal abertas" },
        { a: 15, b: 15, c: "last", t: "Último dia para pedir" },
        { a: 16, b: 23, c: "ship", t: "Entregas e retiradas" },
        { a: 25, b: 25, c: "date", t: "Natal" },
      ],
    },
    {
      key: "pascoa",
      tab: "Páscoa · Mar 2027",
      y: 2027,
      m: 2,
      title: "Março 2027",
      ev: [
        { a: 1, b: 17, c: "open", t: "Encomendas de Páscoa abertas" },
        { a: 18, b: 18, c: "last", t: "Último dia para pedir" },
        { a: 19, b: 26, c: "ship", t: "Entregas e retiradas" },
        { a: 28, b: 28, c: "date", t: "Páscoa" },
      ],
    },
    {
      key: "maes",
      tab: "Dia das Mães · Mai 2027",
      y: 2027,
      m: 4,
      title: "Maio 2027",
      ev: [
        { a: 1, b: 1, c: "open", t: "Encomendas abertas" },
        { a: 2, b: 2, c: "last", t: "Último dia para pedir" },
        { a: 3, b: 8, c: "ship", t: "Entregas e retiradas" },
        { a: 9, b: 9, c: "date", t: "Dia das Mães" },
      ],
    },
    {
      key: "junina",
      tab: "Festa Junina · Jun 2027",
      y: 2027,
      m: 5,
      title: "Junho 2027",
      ev: [
        { a: 1, b: 10, c: "open", t: "Encomendas juninas abertas" },
        { a: 11, b: 11, c: "last", t: "Último dia para pedir" },
        { a: 12, b: 22, c: "ship", t: "Entregas e retiradas" },
        { a: 24, b: 24, c: "date", t: "São João" },
      ],
    },
  ] as { key: CalKey; tab: string; y: number; m: number; title: string; ev: { a: number; b: number; c: CalEventKind; t: string }[] }[],
} as const;

export const howItWorks = {
  eyebrow: "Como funciona",
  title: "Do direct até a *sua porta*.",
  lead: "Sem catálogo engessado. Você conta a ideia, a Nette cria.",
  steps: [
    {
      n: "01",
      title: "Conversa",
      text: "Você chama no direct com a data, a ideia e as cores que gosta. Enviamos referências, o orçamento e combinamos o prazo.",
      highlight: false,
    },
    {
      n: "02",
      title: "Criação",
      text: "A peça é montada à mão, uma a uma. Você acompanha fotos do processo antes de finalizar.",
      highlight: true,
    },
    {
      n: "03",
      title: "Entrega",
      text: "Entrega em São Paulo ou retirada combinada, com embalagem pensada para chegar inteira.",
      highlight: false,
    },
  ],
} as const;

export const backstage = {
  eyebrow: "Bastidores",
  title: "Feito à mão não é *frase de efeito*.",
  lead: "Um pouco da mesa de trabalho da Nette: fitas, frutinhas, cola quente e muita paciência.",
  /** layout: a 5 col 4/5 · b 4 col 1/1 · c 3 col 3/4 · d 3 col 1/1 · e 4 col 4/3 · f 5 col 16/10 */
  shots: [
    { slot: "a", image: { src: "/img/guirlanda-3-45.jpg", alt: "Guirlanda pronta sobre a almofada", width: 900, height: 1125 }, cap: "Peça pronta" },
    { slot: "b", image: { src: "/img/detalhe-laco.jpg", alt: "Laço xadrez em detalhe", width: 900, height: 900 }, cap: "O laço, dobra a dobra" },
    { slot: "c", tone: "rose", soon: "Foto em breve", cap: "Mesa de trabalho" },
    { slot: "d", tone: "sand", soon: "Foto em breve", cap: "Fitas e materiais" },
    { slot: "e", image: { src: "/img/detalhe-frutas.jpg", alt: "Frutinhas e galhos nevados", width: 900, height: 900 }, cap: "Frutinha por frutinha" },
    { slot: "f", tone: "sage", soon: "Vídeo em breve", cap: "Montagem em vídeo" },
  ],
  quote: "\"Cada peça sai daqui com um pedacinho de quem fez.\"",
  quoteBy: "Nette, artesã",
} as const;

export type GalleryKind = "natal" | "frescas" | "permanentes" | "pascoa" | "junina" | "pers";

export const gallery = {
  eyebrow: "Galeria",
  title: "Peças que já foram para *casas*.",
  lead: "Guirlandas, decoração de Natal, Páscoa e Festa Junina, arranjos frescos e permanentes feitos pela Nette. Toque numa foto para ver maior.",
  filtersLabel: "Filtrar fotos",
  filters: [
    { key: "all", label: "Todas" },
    { key: "natal", label: "Natal" },
    { key: "frescas", label: "Flores frescas" },
    { key: "permanentes", label: "Realistas e secas" },
    { key: "pascoa", label: "Páscoa" },
    { key: "junina", label: "Festa Junina" },
    { key: "pers", label: "Personalizados" },
  ] as { key: "all" | GalleryKind; label: string }[],
  /** filtro sem fotos ainda */
  empty: { title: "Fotos em breve", text: "Essa coleção ainda não tem fotos por aqui. Que tal encomendar a sua?", cta: "Encomendar pelo direct" },
  viewer: { open: "Ver foto maior", close: "Fechar", prev: "Foto anterior", next: "Próxima foto", of: "de" },
  /** fit "cover" = foto com fundo; "contain" = arranjo recortado (PNG) sobre um fundo da marca */
  items: [
    { s: "natal", fit: "contain", tone: "rose", image: { src: "/img/guirlanda-natal.png", alt: "Guirlanda de Natal com laço xadrez, frutinhas vermelhas e galhos nevados", width: 720, height: 782 }, label: "Guirlanda de Natal" },
    { s: "pascoa", fit: "contain", tone: "rose", image: { src: "/img/guirlanda-pascoa.png", alt: "Guirlanda de Páscoa com coelho de tecido, lousa escrita Feliz Páscoa, laço laranja e ninho com ovinhos", width: 903, height: 890 }, label: "Guirlanda de Páscoa" },
    { s: "frescas", fit: "contain", tone: "blue", image: { src: "/img/arranjo-eucalipto.png", alt: "Arranjo com eucalipto e estrelícias em vaso de vidro verde", width: 540, height: 960 }, label: "Eucalipto e estrelícias" },
    { s: "junina", fit: "contain", tone: "sand", image: { src: "/img/junina-cenario.png", alt: "Fardos de feno com chapéus de palha, rodas de carroça e girassóis", width: 867, height: 938 }, label: "Cenário junino" },
    { s: "natal", fit: "contain", tone: "sand", image: { src: "/img/natal-centro-mesa.png", alt: "Centro de mesa de Natal com velas, casinha iluminada, frutinhas brancas e bolas douradas e prateadas", width: 936, height: 674 }, label: "Centro de mesa com velas" },
    { s: "permanentes", fit: "contain", tone: "rose", image: { src: "/img/flor-artificial-buque.png", alt: "Buquê de rosas realistas cor de pêssego", width: 444, height: 394 }, label: "Buquê de flores realistas" },
    { s: "pers", fit: "contain", tone: "sage", image: { src: "/img/personalizado-estrelicias.png", alt: "Arranjo de estrelícias e eucalipto em vaso dourado com gravata-borboleta", width: 647, height: 565 }, label: "Estrelícias e eucalipto" },
    { s: "pascoa", fit: "contain", tone: "sage", image: { src: "/img/pascoa-coelho.png", alt: "Escultura de coelho segurando uma flor com cascas de ovo e folhas secas", width: 631, height: 940 }, label: "Coelho com ovos" },
    { s: "frescas", fit: "contain", tone: "sand", image: { src: "/img/arranjo-orquidea.png", alt: "Orquídea roxa em vaso azul", width: 328, height: 585 }, label: "Orquídea" },
    { s: "natal", fit: "contain", tone: "sand", image: { src: "/img/guirlanda-lanterna.png", alt: "Guirlanda nevada com frutinhas brancas, bolas douradas, laço dourado e uma lanterna acesa no centro", width: 940, height: 877 }, label: "Guirlanda com lanterna" },
    { s: "pers", fit: "contain", tone: "rose", image: { src: "/img/personalizado-vaso-branco.png", alt: "Arranjo alto em tons terrosos, com plumas, rosas e folhas, num vaso branco", width: 377, height: 954 }, label: "Arranjo em vaso branco" },
    { s: "permanentes", fit: "contain", tone: "sand", image: { src: "/img/flor-seca-galhos.png", alt: "Galhos secos em vaso de vidro âmbar", width: 328, height: 285 }, label: "Galhos secos" },
    { s: "pascoa", fit: "contain", tone: "sand", image: { src: "/img/pascoa-arvore.png", alt: "Galhos secos com ovos decorados pendurados, em vaso branco, com um casal de coelhos de palha", width: 506, height: 958 }, label: "Árvore de Páscoa" },
    { s: "natal", fit: "contain", tone: "blue", image: { src: "/img/natal-quadros.png", alt: "Dois quadros decorados, um com floco de cristal e outro com bola de pérolas, e o letreiro dourado Feliz Natal", width: 866, height: 760 }, label: "Quadros de Natal" },
    { s: "frescas", fit: "contain", tone: "sage", image: { src: "/img/arranjo-lirios.png", alt: "Lírios amarelos e rosas brancas em vaso de vidro", width: 277, height: 430 }, label: "Lírios e rosas" },
    { s: "pers", fit: "contain", tone: "blue", image: { src: "/img/personalizado-orquidea.png", alt: "Orquídea amarela em cachepô de cerâmica verde-escuro", width: 464, height: 940 }, label: "Orquídea amarela" },
    { s: "frescas", fit: "contain", tone: "rose", image: { src: "/img/arranjo-gloriosa.png", alt: "Gloriosas vermelhas em vaso de vidro alto", width: 450, height: 800 }, label: "Gloriosas" },
    { s: "pascoa", fit: "contain", tone: "blue", image: { src: "/img/pascoa-ovo-flores.png", alt: "Flores frescas coloridas arrumadas numa casca de ovo sobre um ninho", width: 665, height: 904 }, label: "Flores no ovo" },
    { s: "permanentes", fit: "contain", tone: "blue", image: { src: "/img/flor-artificial-rosas.png", alt: "Rosas realistas cor de pêssego em vaso branco", width: 357, height: 360 }, label: "Rosas realistas" },
    { s: "natal", fit: "contain", tone: "blue", image: { src: "/img/natal-casinha.png", alt: "Casinha de madeira branca com janelas iluminadas e telhado nevado", width: 406, height: 519 }, label: "Casinha iluminada" },
    { s: "frescas", fit: "contain", tone: "blue", image: { src: "/img/arranjo-crisantemos.png", alt: "Crisântemos amarelos e roxos em vaso de vidro", width: 384, height: 431 }, label: "Crisântemos" },
    { s: "frescas", fit: "contain", tone: "sand", image: { src: "/img/arranjo-fresias.png", alt: "Arranjo baixo com frésias coloridas", width: 388, height: 368 }, label: "Frésias" },
    { s: "permanentes", fit: "contain", tone: "sage", image: { src: "/img/flor-seca-sempre-viva.png", alt: "Flores secas brancas em hastes longas", width: 225, height: 467 }, label: "Flores secas" },
    { s: "frescas", fit: "contain", tone: "rose", image: { src: "/img/arranjo-rosas.png", alt: "Rosas laranja e salmão em vaso de vidro", width: 200, height: 258 }, label: "Rosas" },
    { s: "frescas", fit: "contain", tone: "sage", image: { src: "/img/arranjo-suculentas.png", alt: "Suculentas em bandeja de madeira em formato de folha", width: 476, height: 210 }, label: "Suculentas" },
  ] as { s: GalleryKind; fit: "cover" | "contain"; tone?: Tone; image: { src: string; alt: string; width: number; height: number }; label: string }[],
} as const;

export const care = {
  eyebrow: "Cuidados",
  title: "Flores duram mais com *pequenos* hábitos.",
  lead: "As flores naturais são delicadas. Com alguns cuidados simples no dia a dia, os arranjos ficam elegantes e frescos por mais tempo.",
  items: [
    {
      k: "01",
      title: "O lugar faz diferença",
      text: "O ideal é manter as flores em ambientes secos, cobertos, frescos e naturalmente arejados. Evite a exposição direta ao sol e também locais abafados ou com pouca circulação de ar.",
      scene: "lugar",
    },
    {
      k: "02",
      title: "Longe do ar-condicionado",
      text: "O ar-condicionado reduz a umidade do ambiente e acelera a desidratação das flores. Sempre que possível, evite posicionar os arranjos sob o fluxo direto do ar-condicionado, de ventiladores ou de correntes de vento intensas.",
      scene: "ar",
    },
    {
      k: "03",
      title: "Corte os caules a cada dois dias",
      text: "Para ajudar na absorção da água, corte cerca de 1 cm da ponta dos caules a cada dois dias, sempre na diagonal. É um gesto simples que mantém as flores hidratadas e com aparência fresca por mais tempo.",
      scene: "corte",
      tip: "1 cm · na diagonal · a cada 2 dias",
    },
    {
      k: "04",
      title: "Água limpa, vaso limpo",
      text: "As flores são sensíveis a bactérias e microrganismos. Use sempre água limpa, troque assim que ela ficar turva e higienize o vaso na troca para preservar a durabilidade das flores.",
      scene: "agua",
    },
    {
      k: "05",
      title: "Retire o que já passou",
      text: "Quando necessário, retire flores ou pétalas que já perderam a beleza, preservando apenas as mais frescas e saudáveis. Assim o arranjo continua harmonioso e bonito por muito mais tempo.",
      scene: "petalas",
    },
  ],
  crafts: {
    eyebrow: "E as peças artesanais?",
    title: "Guirlandas e enfeites também *agradecem*.",
    tiles: [
      { title: "Longe do sol", text: "Fitas e frutinhas desbotam com sol direto. Prefira paredes e portas sombreadas ou internas." },
      {
        title: "Guarde na caixa",
        text: "Fora da época, guarde a peça na caixa em que foi entregue, em local seco. Uma guirlanda bem guardada dura vários Natais.",
      },
      {
        title: "Pó e umidade",
        text: "Tire o pó com um pincel macio ou soprador frio. Evite água e produtos de limpeza sobre fitas e flores artificiais.",
      },
    ],
  },
  ctaPrimary: { label: "Conhecer a assinatura floral", href: "#assinatura" },
  ctaSecondary: "Tirar uma dúvida",
} as const;

export const about = {
  eyebrow: "Sobre a Nette",
  title: "Quem faz, *assina*.",
  portrait: {
    src: "/img/sobre-nette.jpg",
    alt: "Josinete De Oliveira Rossi, a Nette, sorrindo com um pequeno arranjo de flores coloridas nas mãos",
    width: 960,
    height: 1280,
  },
  byline: "Josinete De Oliveira Rossi, designer e artista floral.",
  paragraphs: [
    "A Nette começou fazendo enfeites para a própria casa e para a família. Os pedidos de amigas viraram encomendas, e as encomendas viraram a Nette Artesanato: peças pensadas para cada época do ano, feitas à mão, uma a uma, em São Paulo.",
    "Hoje ela cria guirlandas, decoração de mesa, arranjos de flores realistas e secas, peças personalizadas e assinaturas florais para casas e empresas, em São Paulo. O lema continua o mesmo do primeiro dia: personalizando os seus sonhos.",
  ],
  facts: [
    { strong: "2012", text: "primeira encomenda" },
    { strong: "+100", text: "peças entregues" },
    { strong: "São Paulo", text: "entregas e retiradas" },
  ],
} as const;

export const faq = {
  eyebrow: "Perguntas",
  title: "O que costumam *perguntar*.",
  items: [
    {
      q: "Quanto custa?",
      a: "Cada peça e cada assinatura têm orçamento sob consulta, porque dependem do tamanho, dos materiais e da personalização. Chame no direct ou no WhatsApp com a sua ideia e enviamos o orçamento no mesmo dia, sem compromisso.",
    },
    {
      q: "Em quanto tempo fica pronta?",
      a: "De 5 a 10 dias, dependendo do trabalho, porque cada peça é montada à mão. Perto das datas grandes o prazo aumenta, por isso o calendário de prazos acima.",
    },
    {
      q: "Vocês entregam fora de São Paulo?",
      a: "Não. As entregas são feitas apenas em São Paulo, com data e horário combinados, ou com retirada combinada. Não fazemos envio pelos Correios.",
    },
    {
      q: "Posso escolher cores e tamanho?",
      a: "Pode. Cores do laço, enfeites e tamanho são combinados na conversa, e você vê fotos antes de finalizar.",
    },
    {
      q: "Como faço o pagamento?",
      a: "Pix ou transferência bancária: 50% na confirmação do pedido e 50% na entrega (na primeira entrega, no caso das assinaturas). O sinal reserva as flores e os materiais e garante a exclusividade da peça.",
    },
    {
      q: "Fazem peças para empresas e eventos?",
      a: "Sim, em quantidade e com identidade da empresa, como arranjos e decoração de evento. Vale pedir com mais antecedência.",
    },
    {
      q: "Como cuidar da peça para durar?",
      a: "Guarde em local seco, longe do sol direto, de preferência na caixa em que foi entregue. Uma guirlanda bem guardada dura vários Natais.",
    },
    {
      q: "Como funciona a assinatura floral?",
      a: "Você conta a frequência que imagina e escolhe o tamanho do vaso, e a Nette prepara uma proposta com orçamento sob consulta. Ela monta cada arranjo com flores da época, valida a proposta com você e entrega em dia e horário combinados. Os detalhes estão na ",
      link: { label: "página da assinatura", href: "#assinatura" },
      after: ".",
    },
    {
      q: "Os vasos da assinatura são meus?",
      a: "Não, ficam em comodato: você usa durante a assinatura e devolve no fim, em data combinada. A conservação dos vasos no período é responsabilidade do assinante.",
    },
    {
      q: "Dá para pedir algo que não está no site?",
      a: "Quase tudo aqui começou como um pedido diferente. Mande referências e a Nette diz o que é possível.",
    },
  ] as { q: string; a: string; link?: { label: string; href: string }; after?: string }[],
} as const;

export const finalCta = {
  eyebrow: "Encomendas abertas",
  title: "Vamos criar a *sua* peça?",
  text: `Encomendas por ordem de chegada. Conte a sua ideia em três passos e a mensagem chega pronta no WhatsApp ou no direct. E-mail: ${contact.email}`,
  order: { label: "Montar meu pedido", small: "3 passos · 1 minuto" },
  whatsapp: { label: "WhatsApp", small: contact.whatsappDisplay },
  instagram: { label: "Instagram", small: `${contact.instagramHandle} · direct` },
} as const;

export const instagram = {
  label: "Últimos posts no Instagram",
  eyebrow: "No Instagram",
  follow: `Seguir ${contact.instagramHandle}`,
  postLabel: "Ver post no Instagram",
  videoLabel: "vídeo",
  albumLabel: "álbum",
  /** grade de reserva: só aparece enquanto content/instagram.json não tiver posts (ver scripts/fetch-instagram.mjs) */
  posts: [
    { image: { src: "/img/natal-card.jpg", alt: "Post: guirlanda de Natal", width: 1000, height: 1000 } },
    { image: { src: "/img/detalhe-laco.jpg", alt: "Post: detalhe do laço", width: 900, height: 900 } },
    { tone: "rose", soon: "Post" },
    { image: { src: "/img/detalhe-frutas.jpg", alt: "Post: frutinhas", width: 900, height: 900 } },
    { tone: "sage", soon: "Post" },
    { tone: "sand", soon: "Post" },
  ],
} as const;

export const footer = {
  brandLabel: "Nette Artesanato",
  about: "Peças feitas à mão para cada época do ano, arranjos e assinatura de flores frescas em São Paulo.",
  motto: "Personalizando os seus sonhos.",
  navTitle: "Navegar",
  navLinks: [
    { href: "#colecoes", label: "Coleções" },
    { href: "#arranjos", label: "Arranjos" },
    { href: "#assinatura", label: "Assinatura floral" },
    { href: "#calendario", label: "Prazos" },
    { href: "#galeria", label: "Galeria" },
    { href: "#cuidados", label: "Cuidados" },
    { href: "#sobre", label: "Sobre" },
    { href: "#faq", label: "Perguntas" },
  ],
  contactTitle: "Contato",
  area: { title: "São Paulo, SP", text: "Entrega ou retirada combinada" },
  payment: { title: "Pix ou transferência", text: "50% na confirmação, 50% na entrega" },
  copyright: "© 2026 Nette Artesanato · ",
  owner: "Josinete De Oliveira Rossi",
} as const;

/** diálogo de pedido em 3 passos (+ revisão) */
export const order = {
  titles: {
    1: ["Para qual ocasião?", "Passo 1 de 3"],
    2: ["O que você tem em mente?", "Passo 2 de 3"],
    3: ["Para quando e para quem?", "Passo 3 de 3"],
    4: ["Tudo pronto.", "Revise, copie ou abra o direct com o texto."],
  } as Record<1 | 2 | 3 | 4, [string, string]>,
  initialTitle: "Para qual época?",
  subscriptionStep2Title: "Qual tamanho de vaso?",
  subscriptionValue: "Assinatura floral",
  occasions: [
    { v: "Natal", small: "guirlandas, porta e mesa" },
    { v: "Páscoa", small: "cestas e enfeites" },
    { v: "Festa Junina", small: "bandeirinhas e kits" },
    { v: "Dia das Mães", small: "flores e arranjos" },
    { v: "Arranjo de flores", small: "realistas ou secas" },
    { v: "Assinatura floral", small: "flores frescas por assinatura" },
    { v: "Outra data", small: "conto na mensagem" },
  ],
  pieces: [
    { v: "Guirlanda" },
    { v: "Enfeite de porta" },
    { v: "Decoração de mesa" },
    { v: "Arranjo de flores realistas" },
    { v: "Arranjo de flores secas" },
    { v: "Peça personalizada" },
    { v: "Ainda não sei", small: "quero sugestões" },
  ],
  subscriptionVases: [
    { v: "Vaso M", small: "tamanho médio" },
    { v: "Vaso G", small: "tamanho grande" },
    { v: "Ainda não sei qual vaso", label: "Ainda não sei", small: "quero orientação" },
  ],
  labels: {
    qty: "Quantidade",
    qtyPlaceholder: "Ex.: 1",
    date: "Para quando você precisa?",
    dateFloral: "Quando quer começar?",
    datePlaceholder: "dd/mm/aaaa",
    name: "Seu nome",
    namePlaceholder: "Como podemos te chamar",
    idea: "Alguma ideia, cor ou referência? (opcional)",
    ideaPlaceholder: "Ex.: laço azul, tons neutros, tema floresta",
    message: "Sua mensagem, pronta para enviar",
  },
  errors: {
    qty: "Informe a quantidade (mínimo 1).",
    name: "Informe o seu nome.",
    date: "Use o formato dd/mm/aaaa, com uma data válida.",
    datePast: "Escolha uma data a partir de hoje.",
  },
  calendar: {
    open: "Abrir calendário",
    prev: "Mês anterior",
    next: "Próximo mês",
    months: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"],
    weekdays: ["D", "S", "T", "Q", "Q", "S", "S"],
    weekdaysLong: ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"],
  },
  buttons: {
    close: "Fechar",
    back: "Voltar",
    next: "Continuar",
    copy: "Copiar texto",
    instagram: "Abrir o direct",
    whatsapp: "Abrir no WhatsApp",
  },
  feedback: {
    copied: "Copiado. Cole no direct do @nette_artesanato.",
    copyFallback: "Selecione o texto e copie com Ctrl+C.",
    instagram: "Texto copiado. No direct, é só colar e enviar.",
    whatsapp: "O WhatsApp abre com a mensagem pronta. É só enviar.",
  },
} as const;

/** "antes *itálico* depois" → partes para renderizar com <em> */
export function splitEm(text: string): { text: string; em: boolean }[] {
  return text.split("*").map((t, i) => ({ text: t, em: i % 2 === 1 })).filter((p) => p.text !== "");
}
