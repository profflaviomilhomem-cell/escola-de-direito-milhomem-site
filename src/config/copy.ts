/**
 * Copy e tom de voz — fonte única para textos institucionais.
 *
 * Tom: Sábio + Cuidador (Livro-Guia 1.7–1.8) — erudito acessível, concreto,
 * em segunda pessoa quando fala com o aluno, sem jargão de infomarketing.
 *
 * Estratégia: a Escola aparece em primeiro plano; Flávio como professor,
 * autor e voz do programa (identidade visível, sem explorar cargo institucional
 * na captação). Vínculo com o MPDFT e trajetória completa ficam em /sobre.
 *
 * DNA: `docs/adr/livro-guia-flavio.md` (Caps. 1, 1.5, 1.8, 9).
 *
 * 03/12/2026: a oferta deixou de ser cohort datado (1º/09, 12 semanas, encontros
 * ao vivo, 50 vagas) e virou CURSO GRAVADO (29/12: vendido pela Stone e assistido aqui), com
 * 1 ano de acesso e garantia de 7 dias. Ver `src/config/vendas.ts` — os textos
 * que mudam quando a venda abre leem `VENDAS_ABERTAS` de lá.
 * Papel do professor nas peças: "coordenação pedagógica e aulas" (palavras do
 * Flávio, 25/11/2026). Não usar "conduz"/"conduzido por".
 */

import { OFERTA, VENDAS_ABERTAS } from "./vendas";

const ACESSO = `${OFERTA.acessoMeses} meses`;
const GARANTIA = `${OFERTA.garantiaDias} dias`;
const AULAS = `${OFERTA.aulas} aulas`;
const DURACAO = OFERTA.cargaHoraria;

export const copy = {
  legal: {
    marketingFootnote:
      "A Escola Flávio Milhomem é um projeto educacional privado. Não representa o Ministério Público e não utiliza cargo institucional para captação de alunos. O magistério é exercido em conformidade com a legislação aplicável.",
    sobreEscola:
      "As atividades da Escola são distintas da função institucional. Sobre vínculo com o MPDFT, formação e cargos, veja esta página em caráter biográfico.",
  },

  /** Variantes do guia 1.5 / 1.11 — uso por canal (redes, footer, biografia) */
  guia: {
    taglineInstitucional: "A Escola do Promotor.",
    taglineAlternativa: "Direito criminal pela perspectiva da acusação.",
    /** Uso externo (Instagram, materiais onde o MP já é contexto público) */
    bioInstagram:
      "Professor de Direito Penal · Perspectiva da acusação · Autor e docente há 30 anos",
    /** Referência interna — não usar no hero de captação */
    heroPvuInstitucional:
      "Direito criminal ensinado por quem está no Ministério Público — o lado que decide o que vira denúncia.",
  },

  site: {
    tagline: "Direito criminal pela perspectiva da acusação",
    pvuShort:
      "Cursos com método, leitura de fontes e linguagem de tribunal — o ângulo da acusação explicado por quem leciona e publica no tema há 30 anos.",
    description:
      "Escola Flávio Milhomem — escola de direito criminal. Programas de direito penal e processo penal pela perspectiva da acusação, com coordenação pedagógica e aulas de Flávio Milhomem, professor e autor, com formação na Universidade Católica Portuguesa e na École Nationale de la Magistrature.",
  },

  professor: {
    fullName: "Flávio Milhomem",
    marketingTitle: "Professor de Direito Penal e Processo Penal",
    marketingBioShort:
      "Professor, autor e docente há 30 anos. Obras em direito penal, processo penal e justiça militar; formação em Portugal e na França.",
    schemaJobTitle: "Professor de Direito Penal",
    bioRoleLine:
      "Promotor de Justiça do MPDFT desde 1996. Professor de Direito Penal há 30 anos.",
    careerYears: 30,
    teachingYears: 30,
    education: [
      {
        institution: "Universidade Católica Portuguesa",
        program: "Mestrado em Ciências Jurídico-Criminais",
      },
      {
        institution: "École Nationale de la Magistrature (França)",
        program: "Especialização",
      },
    ] as const,
  },

  home: {
    hero: {
      // 03/12/2026: curso gravado. Só diz "acesso imediato" quando a venda
      // está aberta — antes disso, prometer compra é porta fechada.
      eyebrow: VENDAS_ABERTAS
        ? "Curso gravado · acesso imediato"
        : "Curso gravado · inscrições em breve",
      titleLine1: "A",
      titleEmphasis1: "Escola",
      titleLine2: "de direito",
      titleEmphasis2: "criminal",
      tagline:
        "Direito criminal pela perspectiva da acusação — com o rigor de quem ensina em sala e aplica no tribunal, com método e leitura de fontes.",
      bio: "A maioria dos cursos de direito criminal ensina para a prova. Este foi construído para a prática.",
      ctaPrimary: "Conhecer o curso",
      ctaSecondary: "Receber o boletim",
      // `ctaCalculadora` removido em 24/08/2026: era config morta — nenhum
      // componente lia esta chave. A Calculadora segue no menu principal e no
      // FAQ; o que saiu do ar foi só a promessa de conteúdo no pé dela.
    },
    /** Depoimentos: ver `src/data/turma-fundadora-avaliacoes.ts` */
    testimonials: {
      eyebrow: "Alunos",
      title: "Avaliações dos",
      titleEmphasis: "alunos",
    },
    calculadoraBand: {
      eyebrow: "Ferramenta gratuita",
      title: "Calculadora de",
      titleEmphasis: "pena",
      lead: "Simule regime, progressão e detração com base na legislação vigente — útil para estudo e revisão de casos.",
      cta: "Abrir calculadora",
    },
    stats: [
      { val: "30", label: "Anos de prática jurídica" },
      { val: "30", label: "Anos de docência superior" },
      { val: "IV", label: "Obras publicadas" },
      { val: "24k", label: "Seguidores na comunidade jurídica" },
    ] as const,
    manifesto: {
      title: "Feito para a",
      titleEmphasis: "prática",
      titleEnd: "forense.",
      paragraphs: [
        "A maioria dos cursos de direito criminal ensina para a prova. Este foi construído para a prática.",
        "Se você atua na advocacia criminal, ou quer começar a atuar com consistência, já percebeu que falta algo nos cursos do mercado: a visão de quem está do outro lado.",
        "Não basta dominar a teoria. Para defender bem, é preciso entender como a acusação pensa, como constrói sua estratégia e quais precedentes utiliza para sustentar uma denúncia ou um recurso.",
        "É exatamente isso que você vai encontrar aqui.",
        "Conteúdo produzido por um Promotor de Justiça em atividade, com mais de três décadas de atuação no sistema de justiça criminal, sem apostila reciclada, sem promessa vaga, sem atalho que não existe.",
      ] as const,
      linkLabel: "Ler a proposta da Escola",
    },
    programa: {
      sectionTitle: "O que você vai estudar",
      sectionEmphasis: "no curso",
      courseName: "Prova Digital no Processo Penal",
      ctaLabel: "Ver ementa completa",
    },
    professorSection: {
      eyebrow: "Coordenação pedagógica e aulas",
      titleLine1: "Flávio",
      titleEmphasis: "Milhomem",
      lead: "Flávio Milhomem leciona Direito Penal e Processo Penal há 30 anos, é autor de obras adotadas em graduação e concurso, e formou-se academicamente na Universidade Católica Portuguesa e na École Nationale de la Magistrature.",
      body: "Você não recebe só videoaulas soltas: recebe método, referências e um caminho em ordem — da cadeia de custódia às decisões que hoje orientam os tribunais. A trajetória na carreira pública e os vínculos institucionais estão descritos com transparência na biografia.",
      ctaLabel: "Biografia e credenciais",
    },
    cohort: {
      eyebrow: "Curso gravado",
      title: "Prova Digital no",
      titleEmphasis: "Processo Penal",
      priceDisplay: "297",
      priceSuffix: ",00",
      note: `${AULAS} gravadas, ${ACESSO} de acesso e garantia de ${GARANTIA}.`,
      cta: VENDAS_ABERTAS ? "Comprar agora" : "Entrar na lista de espera",
      chips: [
        `${AULAS} · ${DURACAO}`,
        `${ACESSO} de acesso`,
        "Certificado de conclusão",
      ] as const,
    },
  },

  newsletter: {
    eyebrow: "Bastidor da Acusação",
    title: "Boletim quinzenal pelo",
    titleEmphasis: "ângulo da acusação",
    lead: "A cada quinze dias, na sua caixa de entrada: comentário a informativos do STJ e do STF em matéria penal, leitura recomendada e o que importa na Escola. Sem filler. Sem spam.",
  },

  dossie: {
    coverTitle1: "A Escola de",
    coverTitleEmphasis: "direito criminal",
    coverSubtitle: "Programa inaugural · Brasília · 2026",
    sealLabel: "FM",
    gyroHint: "Toque para ativar o movimento",
    // 26/08/2026: o carimbo do dossiê dizia "11 AGOSTO" / "11 AGO" cravado à
    // mão em três pontos de dossie-3d.tsx — fora deste arquivo, e por isso
    // sobreviveu à limpeza de 06/08 que tirou o marco de 11 de agosto do
    // cronograma. A data venceu: um carimbo "INÍCIO 11 AGO" na home em 26/08
    // é o marco vencido que aquela limpeza existia para evitar. O rótulo passa
    // a morar aqui — para voltar a datar, basta trocar a string.
    startLabel: VENDAS_ABERTAS ? "ABERTO" : "EM BREVE",
    startLabelShort: VENDAS_ABERTAS ? "ABERTO" : "EM BREVE",
  },

  edicaoLancamento: {
    eyebrow: "Curso gravado · Escola Flávio Milhomem",
    title: "Prova Digital no",
    titleEmphasis: "Processo Penal",
    lead: `Prova digital e cadeia de custódia pela perspectiva da acusação, em ${AULAS} gravadas para assistir no seu ritmo. Coordenação pedagógica e aulas de Flávio Milhomem — professor, autor e docente com 30 anos em sala. Sobre formação, obras e trajetória profissional, veja a`,
    leadLinkLabel: "página Sobre",
    ctaInvestimento: "Ver investimento",
    ctaLista: VENDAS_ABERTAS ? "Comprar agora" : "Entrar na lista de espera",
    // Índice de âncoras (13/08/2026). Insper e Maven abrem a página de curso com
    // um índice: o leitor cético não lê em ordem, vai direto à ementa e ao preço.
    // Sem ele, esse leitor rola até cansar e sai.
    navItems: [
      { href: "#ementa-title", label: "Ementa" },
      { href: "#como-funciona-title", label: "Como funciona" },
      { href: "#sobre-prof-title", label: "Professor" },
      { href: "#investimento", label: "Investimento" },
      { href: "#faq", label: "Perguntas" },
    ] as const,
    // Faixa de números do hero. REGRA: só entra número MEDIDO ou DECIDIDO.
    // 10 aulas e 2h47 foram medidos com ffprobe em 04/08; acesso e garantia
    // são a oferta decidida em 03/12/2026 (`vendas.ts`).
    numeros: [
      { valor: String(OFERTA.aulas), label: "aulas gravadas" },
      { valor: DURACAO, label: "de conteúdo" },
      { valor: String(OFERTA.acessoMeses), label: "meses de acesso" },
      { valor: String(OFERTA.garantiaDias), label: "dias de garantia" },
    ] as const,
    // Bloco "o problema" (13/08/2026). Nenhuma das cinco landings do benchmark
    // abre apresentando o produto: todas nomeiam a dor primeiro. Este texto
    // descreve o cenário profissional, NÃO promete resultado — promessa de
    // resultado em peça assinada por Promotor em atividade é o risco do cap. 9.
    problemaEyebrow: "O ponto cego",
    problemaTitle: "A prova que decide o caso é a que ninguém sabe atacar.",
    problemaBody:
      "Print de conversa, extração de celular, geolocalização, metadados: a prova digital entrou no processo penal antes de a prática forense aprender a discuti-la. Quando a defesa não sabe onde a cadeia de custódia se rompe, o laudo entra nos autos como se fosse fato — e deixa de ser discutido.",
    videoNote:
      "Vídeo do professor no YouTube: metodologia de estudo com videoaulas e materiais em PDF — a mesma base do curso.",
    videoTitle:
      "Como usar videoaulas e PDFs para memorizar Direito — Professor Flávio Milhomem",
    pilaresTitle: "Por que esta edição",
    pilares: [
      {
        title: "Perspectiva da acusação",
        body: "O conteúdo parte de como a denúncia se forma, como a prova é produzida e como a tese se sustenta — recorte que raramente aparece com densidade em cursos generalistas.",
      },
      {
        title: "No seu ritmo",
        body: `Acesso imediato depois da confirmação do pagamento, por ${ACESSO}. Você assiste quando e quantas vezes quiser, no computador ou no celular.`,
      },
      {
        title: "Conteúdo gravado",
        body: `${AULAS} em 3 módulos — fundamentos, técnica e jurisprudência do STJ —, com vídeo editado e slides.`,
      },
    ] as const,
    paraQuemTitle: "Para quem é",
    paraQuemLead:
      "Público profissional: advogados criminalistas, delegados, membros do Ministério Público e magistrados que lidam com prova digital no processo penal — e quem quer dominar a construção da acusação, a prova e a sustentação em tribunal.",
    paraQuemSim:
      "É para você se atua (ou quer atuar) no processo penal e busca método aplicável à prova digital.",
    paraQuemNao:
      // Referência ao "Direito Penal em Questões, na Eduzz" removida em 04/08/2026:
      // produto inativo (conta do professor restrita). Ver `data/produtos-escola.ts`.
      "Não é para você se procura promessa de aprovação em concurso — este curso é sobre método de trabalho no processo penal, não sobre preparação para provas objetivas.",
    // 13/08/2026 — as duas frases acima viradas em colunas. NENHUMA afirmação
    // nova: cada linha é um pedaço do que `paraQuemSim`/`paraQuemNao` já diziam.
    // O bloco "não é para você" é o que mais destoa do infoproduto comum e o mais
    // indicado aqui: dizer para quem NÃO é sobe a conversão de quem é e derruba
    // pedido de reembolso — e o leitor é advogado, treinado em achar a cláusula
    // escondida. Referência: Curso Ênfase (ENAM 2026.2), medido em 13/08.
    paraQuemSimTitle: "É para você se",
    paraQuemSimItems: [
      "Atua — ou quer atuar — no processo penal",
      "Busca método aplicável, não teoria geral",
      "Quer entender como a acusação constrói a prova digital",
    ] as const,
    paraQuemNaoTitle: "Não é para você se",
    paraQuemNaoItems: [
      "Procura promessa de aprovação em concurso",
      "Quer preparação para prova objetiva, não método de trabalho",
    ] as const,
    ementaTitle: `Ementa do curso (${AULAS})`,
    cronogramaTitle: "O que você recebe",
    cronogramaItems: [
      // 03/12/2026: sem datas de turma — o curso é gravado e o acesso é
      // imediato depois da compra.
      VENDAS_ABERTAS
        ? "Inscrições abertas — acesso imediato após a confirmação do pagamento"
        : "Inscrições: abertura em breve — anunciada primeiro para quem está na lista",
      `Acesso: ${ACESSO} a partir da compra`,
      // Carga horária real, medida nos arquivos de vídeo em 04/08/2026 (2h47min37s
      // somando as 10 aulas). O texto anterior anunciava "60–80 horas", número que
      // não corresponde a nada medido — carga inflada em peça assinada por Promotor
      // de Justiça em atividade é o risco que o cap. 9 do Livro-Guia existe para
      // evitar. Se o professor quiser declarar carga de estudo maior (somando
      // slides, materiais e questões), o número precisa vir de um plano de estudos
      // escrito, e esta linha muda junto com a do certificado.
      `Conteúdo gravado: ${AULAS} · ${DURACAO}`,
    ] as const,
    comoFuncionaTitle: "Como funciona",
    // Cada linha aqui é oferta veiculada (art. 30 do CDC vincula o fornecedor).
    // 03/12/2026: oferta nova (curso gravado). Saíram as linhas de
    // liberação semanal, fórum com prazo de resposta e encontros ao vivo —
    // nada disso faz parte da entrega, e oferta veiculada vincula.
    comoFuncionaItems: [
      `Compra aqui no site, com pagamento processado pela ${OFERTA.plataforma}: PIX, boleto ou cartão`,
      "Acesso pela área do aluno deste site, com o e-mail e a senha que você cria na compra",
      `Todas as ${AULAS} disponíveis desde o primeiro dia`,
      `Acesso por ${ACESSO} a partir da compra`,
    ] as const,
    investimentoTitle: "Investimento",
    investimentoPriceMain: "R$ 297,00",
    investimentoPriceInstallments: "",
    investimentoPriceLead: "",
    investimentoCheckoutNote: `PIX, boleto ou cartão. Pagamento processado pela ${OFERTA.plataforma}.`,
    investimentoSelo: `${ACESSO} de acesso · ${AULAS}`,
    investimentoGarantia: `Garantia de ${GARANTIA}, conforme a política publicada em /reembolso.`,
    // 03/12/2026: o destino do botão vem de `destinoCompra()` (vendas.ts) —
    // checkout quando a venda está aberta, lista de espera antes disso.
    investimentoCta: VENDAS_ABERTAS
      ? "Comprar agora"
      : "Entrar na lista de espera",
    // Linha de contexto da barra fixa (13/08/2026). A barra acompanha o scroll
    // e é o único lugar onde preço e chamada aparecem juntos o tempo todo.
    // 24/08/2026: a data volta, junto com o cronograma e o hero.
    barraOfertaNote: VENDAS_ABERTAS ? "Acesso imediato" : "Inscrições em breve",
    faqTitle: "Perguntas frequentes",
    faq: [
      {
        q: "Quando eu começo?",
        // Reescrito em 06/08/2026. A resposta anterior ancorava a data no "evento
        // de 11 de agosto em Brasília" — evento anterior à entrada do site no ar
        // (17/08), que o leitor encontraria já vencido.
        // 24/08/2026: a data volta (1º/09), mas a resposta não afirma que as
        // inscrições já estão abertas — elas dependem do checkout, que ainda
        // não vende.
        // 03/12/2026: curso gravado, sem data de turma.
        a: VENDAS_ABERTAS
          ? "Assim que o pagamento é confirmado. Com PIX ou cartão, o curso é liberado na área do aluno em poucos minutos; com boleto, depois da compensação (até 3 dias úteis)."
          : "As inscrições abrem em breve. Quem está na lista é avisado primeiro, por e-mail.",
      },
      {
        q: "Quanto tempo preciso ter?",
        // Reescrito em 06/08/2026. A resposta anterior dizia "entre cinco e sete
        // horas" por semana — vezes 12 semanas, são 60 a 84 horas, exatamente a
        // carga inflada que a linha do cronograma corrigiu em 04/08 (o conteúdo
        // gravado tem 2h47 no total, medido nos arquivos). O número tinha voltado
        // pela porta dos fundos, expresso por semana em vez de no total.
        // Regra desta página: só entra número que alguém mediu. Tempo de estudo do
        // aluno não foi medido e por isso não é anunciado como se tivesse sido.
        a: `O conteúdo gravado soma ${DURACAO}, em ${AULAS}. Você assiste no seu ritmo, durante os ${ACESSO} de acesso. O tempo total de dedicação depende de quanto você aprofundar nos materiais e nas leituras indicadas.`,
      },
      {
        q: "Como funciona o reembolso?",
        a: `Você tem ${GARANTIA} após a compra para pedir o reembolso integral, nos termos do Código de Defesa do Consumidor. O pedido é feito em “Minha conta”, na área do aluno.`,
      },
      {
        q: "Há certificado?",
        // O texto anterior condicionava o certificado a "percentual mínimo de aulas
        // e participação previstos no regulamento da turma" — regulamento que NÃO
        // existe. O critério real está em `lib/certificates.ts`: 100% das aulas
        // concluídas. Descrever o critério que o código aplica, e só ele.
        a: `Sim — certificado de conclusão, emitido ao concluir as ${AULAS}.`,
      },
      {
        q: "O programa substitui preparatório de concurso?",
        a: "Não. O curso aprofunda a prova digital no processo penal pela ótica da acusação; pode complementar, mas não substitui, um preparatório generalista.",
      },
    ] as const,
    fechamentoTitle: "Prova Digital no Processo Penal",
    fechamentoNote: "Curso gravado da Escola Flávio Milhomem",
    fechamentoCta: VENDAS_ABERTAS
      ? "Comprar agora"
      : "Entrar na lista de espera",
    depoimentosTitle: "Avaliações dos alunos",
    depoimentosLead: "Relatos de alunos — publicados com autorização.",
    materiaisInclusosTitle: "Materiais inclusos",
    // 03/12/2026: saíram apostila, mapa mental, caderno de questões e
    // decisões anotadas — não existem (inventário de promessas de 24/08).
    // Ficam só os slides, que existem para as 10 aulas.
    materiaisInclusos: [
      `${AULAS} gravadas e editadas (${DURACAO})`,
      "Slides de cada aula",
      `Certificado de conclusão ao concluir as ${AULAS}`,
    ] as const,
    // Bloco 3 — Sobre o professor (mini-bio, compliance-safe)
    sobreTitle: "Quem dá as aulas",
    sobreParagraphs: [
      "Flávio Milhomem é professor de Direito Penal e Processo Penal há 30 anos e autor de obras adotadas em graduação e em preparação para concursos.",
      "Formou-se academicamente na Universidade Católica Portuguesa (mestrado em Ciências Jurídico-Criminais) e na École Nationale de la Magistrature, na França, somando três décadas de prática no sistema de justiça criminal.",
      "A trajetória completa, com credenciais verificáveis e os vínculos institucionais descritos com transparência, está na página Sobre.",
    ] as const,
    sobrePhotoAlt: "Retrato do professor Flávio Milhomem",
    sobreCtaLabel: "Biografia e credenciais",
    // Bloco 13 — Garantia risco zero
    garantiaTitle: "Garantia de risco zero",
    garantiaBody: `Você tem ${GARANTIA} após a compra para conhecer o curso por dentro. Se concluir que não é o caminho certo agora, basta pedir: o valor é devolvido integralmente, sem letras miúdas, conforme a política publicada em /reembolso.`,
    faqExtra: [
      {
        q: "Posso assistir no celular?",
        a: "Sim. As aulas funcionam no navegador do celular, sem instalar nada.",
      },
      {
        q: "Há encontro presencial obrigatório?",
        // 06/08/2026: a resposta anterior falava do marco de 11 de agosto no
        // futuro ("é opcional e aberto a inscritos no evento"). O evento
        // acontece em 11/08 e o site entra no ar em 17/08 — para quem lê, já
        // passou. Reescrito no passado, e o evento sai da posição de item do
        // curso para virar contexto de origem da Escola.
        // 21/08/2026: o evento de abertura foi adiado; a resposta deixa de
        // afirmar que ele aconteceu.
        a: "Não. O curso é inteiramente online e gravado — nada depende de presença física.",
      },
      {
        q: "Qual é o investimento?",
        a: `{preco}, com PIX, boleto ou cartão, e garantia de ${GARANTIA}, conforme a política publicada em /reembolso.`,
      },
      {
        q: "Por quanto tempo terei acesso ao conteúdo?",
        a: `Por ${ACESSO} a partir da compra — você pode rever as aulas quantas vezes quiser nesse período.`,
      },
      {
        q: "Para quem é o curso?",
        // Idem: menção à Eduzz removida em 04/08/2026 (produto inativo).
        a: "Para o público profissional do processo penal — advogados criminalistas, delegados, membros do Ministério Público e magistrados — que busca método aplicável à prova digital.",
      },
    ] as const,
  },

  contato: {
    eyebrow: "Fale com a Escola",
    title: "Contato",
    lead: "Dúvidas sobre o curso, parcerias acadêmicas ou imprensa. Respondemos em até três dias úteis.",
    responseNote: "Prazo de resposta: até 3 dias úteis.",
    formTitle: "Enviar mensagem",
    formSuccess:
      "Mensagem recebida. Retornaremos em breve no e-mail informado.",
  },

  /**
   * FAQ institucional — /faq (guia Apêndice F.1: "perguntas frequentes sobre
   * a Escola, sobre o Flávio, sobre os cursos, sobre o regime de magistério").
   * Tom compliance-safe: transparência factual sem usar o cargo como isca.
   * Respostas em 2-4 frases diretas (AEO, guia 6.7).
   */
  faqInstitucional: {
    eyebrow: "Perguntas frequentes",
    title: "FAQ",
    titleEmphasis: "institucional",
    lead: "Respostas diretas sobre a Escola, o professor, os cursos e o regime de magistério. Dúvidas sobre o curso têm seção própria na página do curso.",
    items: [
      {
        q: "O que é a Escola Flávio Milhomem?",
        a: "É uma escola digital de Direito Penal e Processo Penal que ensina pela perspectiva da acusação — como a denúncia se forma, como a prova é produzida e como a tese se sustenta nos tribunais. Os cursos são gravados, para assistir no seu ritmo.",
      },
      {
        q: "Quem é Flávio Milhomem?",
        a: "Professor de Direito Penal e Processo Penal com 30 anos de docência superior e 30 anos de prática jurídica, autor de obras adotadas em graduação e concursos. Formou-se academicamente na Universidade Católica Portuguesa (mestrado) e na École Nationale de la Magistrature, na França. A trajetória completa, com credenciais verificáveis, está na página Sobre.",
      },
      {
        q: "O que significa ensinar pela “perspectiva da acusação”?",
        a: "Significa partir do raciocínio de quem constrói a acusação: por que cada linha da denúncia é escrita daquela forma, quais precedentes a sustentam e como a prova é estruturada. Esse recorte raramente aparece com densidade nos cursos generalistas, voltados à teoria ou ao ângulo da defesa.",
      },
      {
        q: "Membro do Ministério Público pode lecionar?",
        a: "Sim. O exercício do magistério é prerrogativa constitucional do membro do Ministério Público (art. 128, §5º, II, “a”, da Constituição Federal), exercido sem prejuízo da função institucional. A Escola opera em estrita observância das normas aplicáveis, com separação rigorosa entre a atividade docente e a função pública.",
      },
      {
        q: "A Escola presta consultoria ou atua em casos concretos?",
        a: "Não. A Escola é exclusivamente educacional: não presta consultoria individual sobre caso concreto, não atua em representação de partes e não emite parecer em litígio específico. Também não mantém patrocínio ou parceria comercial com escritórios de advocacia.",
      },
      {
        q: "Quais cursos a Escola oferece?",
        a: `O curso principal é Prova Digital no Processo Penal — ${AULAS} gravadas sobre cadeia de custódia e prova digital. O catálogo completo, com ementas, está na página de cursos.`,
      },
      {
        q: "Os cursos emitem certificado?",
        // Mesmo ajuste do FAQ do curso: o critério é 100% das aulas concluídas, e o
        // "regulamento da turma" citado antes não existe.
        a: "Sim. Ao concluir todas as aulas da trilha, o aluno recebe certificado de conclusão da Escola, com autenticação verificável por código.",
      },
      {
        q: "Qual é a política de reembolso?",
        a: `Garantia de ${GARANTIA} a partir da compra, com reembolso integral, como prevê o Código de Defesa do Consumidor. A política completa está publicada na página de reembolso.`,
      },
      {
        q: "Que conteúdo gratuito a Escola mantém?",
        // 24/08/2026: cheguei a tirar "aulas abertas no canal do YouTube"
        // porque não consegui verificar o canal daqui. O Carlos confirmou no
        // mesmo dia que o canal existe e é de lá que saem as aulas abertas —
        // então a frase voltou. Entrou também o quiz, que virou a isca da
        // Escola no lugar dos dois PDFs cancelados pelo Flávio.
        a: "Um blog editorial com análises de decisões do STJ e do STF em matéria penal, um boletim quinzenal por e-mail (Bastidor da Acusação), a Calculadora de Pena Hipotética — ferramenta didática gratuita, um quiz de 20 questões com diagnóstico de trilha de estudo e aulas abertas no canal do YouTube.",
      },
      {
        q: "Como entrar em contato com a Escola?",
        // Endereço repetido à mão de propósito: `site.ts` importa este arquivo,
        // então importar `siteConfig` aqui criaria ciclo. Se o e-mail oficial
        // mudar, mudar nos dois lugares (`site.ts` → contact.email).
        a: "Pelo formulário da página de contato ou pelo e-mail prof.flaviomilhomem@gmail.com. O prazo de resposta é de até 3 dias úteis.",
      },
    ] as const,
  },

  /**
   * Evento de abertura — 11/08/2026, Brasília.
   *
   * Reescrito no PASSADO em 06/08/2026. O evento acontece em 11/08 e o site
   * entra no ar em 17/08: todo visitante desta página chega depois. O texto
   * anterior estava no futuro e a página oferecia um formulário "Confirmar
   * presença" — e ela está no `sitemap.ts`, ou seja, é submetida ao Google.
   * Convite para confirmar presença em evento vencido é quebra de confiança
   * com o público que a Escola quer (advogados), logo na primeira visita.
   *
   * A captura de lead foi mantida, mas com a promessa trocada: em vez de vaga
   * num evento que já ocorreu, o registro dá acesso ao material do painel.
   * A página deixa de ser convite e passa a ser prova de autoridade.
   */
  // 21/08/2026: o evento de 11/08 NÃO aconteceu — foi adiado. A página deixa
  // de ser registro ("Aconteceu") e volta a ser aviso de data a confirmar, sem
  // prometer dia. Quando a nova data e o novo nome forem definidos, criar a
  // página nova e redirecionar este slug (ver next.config.ts).
  evento: {
    eyebrow: "Em breve · nova data · Brasília",
    title: "Evento de abertura",
    titleEmphasis: "da Escola",
    lead: "O evento de abertura da Escola Flávio Milhomem — painel sobre Direito Penal contemporâneo e aula inaugural pela perspectiva da acusação — teve a data remarcada. A nova data será anunciada em breve, primeiro para quem está na lista.",
    agendaTitle: "Programação prevista",
    agenda: [
      "Painel: Direito Penal contemporâneo",
      "Aula inaugural — perspectiva da acusação",
      "Apresentação do curso Prova Digital no Processo Penal",
    ] as const,
    rsvpTitle: "Quer ser avisado da nova data?",
    rsvpLead:
      "Deixe seu e-mail para receber a data, o convite e o material da aula inaugural assim que forem divulgados.",
    rsvpCta: "Quero ser avisado",
    rsvpSuccess: "Registrado. Você receberá a nova data por e-mail.",
  },

  sobre: {
    metaDescription:
      "Escola Flávio Milhomem — escola de direito criminal. Biografia de Flávio Milhomem: docência, obras e trajetória. Credenciais acadêmicas e informações institucionais.",
    introLead:
      "A maioria dos cursos de direito criminal ensina para a prova. Este foi construído para a prática.",
    introBody:
      "Se você atua na advocacia criminal, ou quer começar a atuar com consistência, já percebeu que falta algo nos cursos do mercado: a visão de quem está do outro lado. Não basta dominar a teoria — é preciso entender como a acusação pensa, como constrói sua estratégia e quais precedentes utiliza para sustentar uma denúncia ou um recurso. Conteúdo produzido por um Promotor de Justiça em atividade, com mais de três décadas de atuação no sistema de justiça criminal, sem apostila reciclada, sem promessa vaga, sem atalho que não existe.",
    portraitCaption: "Professor e autor · Docência e obras",
    credentialsLead:
      "Na carreira pública, Flávio Milhomem é Promotor de Justiça do Ministério Público do Distrito Federal e Territórios (MPDFT) desde 1996. Na docência, leciona Direito Penal e Processo Penal há 30 anos, com mestrado pela Universidade Católica Portuguesa e especialização pela École Nationale de la Magistrature francesa.",
    propostaClosing:
      "A Escola existe para transmitir, com rigor e ética, o modo de pensar a acusação — com método, leitura de fontes e rigor. O magistério privado não se confunde com a função institucional.",
  },
} as const;
