export const studentPortal = 'https://auni.plataformaintegra.com.br/';
export const description =
  'AUNI – Associação Nacional União. Projetos e ações em educação, cidadania, esporte, meio ambiente e desenvolvimento social.';

export const institution = {
  cnpj: '29.992.737/0001-10',
  cnpjFile: '/assets/img/cnpj.pdf',
  estatutoFile: '/assets/img/estatuto-social.pdf',
  razaoSocial: 'Associação Nacional União — AUNI',
  endereco: 'Rua Rio Grande do Norte, nº 1436, Sala 813/410, Savassi, Belo Horizonte - MG, CEP 30130-138',
  telefone: '(22) 9806-8456',
  emails: 'Institucional: contato@anuniao.com.br · Contratações: anuniaocontratacao@gmail.com',
  natureza: 'Associação Privada sem Fins Lucrativos (OSC · Abertura 27/02/2018 · MROSC - Lei nº 13.019/2014)',
};

export const navigation = [
  ['Home', '/index.html'],
  ['Quem Somos', '/sobre.html'],
  ['Áreas de Atuação', '/areas.html'],
  ['Projetos', '/projetos.html'],
  ['Editais', '/editais.php'],
  ['Notícias', '/noticias.html'],
  ['Contato', '/contato.html'],
  ['Transparência', '/transparencia.html'],
] as const;

export const titles: Record<string, string> = Object.fromEntries(
  navigation.map(([title, path]) => [path, title]),
);
Object.assign(titles, {
  '/': 'Home',
  '/editais.html': 'Editais',
  '/privacidade.html': 'Termos de Privacidade',
  '/regulamento.html': 'Regulamento de Campanhas',
  '/cadastrese.html': 'Cadastre-se',
  '/publicacoes.html': 'Publicações',
  '/matricula_aluno.php': 'Portal do Aluno',
  '/default.php': 'Página padrão',
  '/sistema/v3/fornecedor/cadastro': 'Cadastro de fornecedor',
});

export const projects = [
  {
    title: 'Educação Integral',
    text: 'Atividades formativas integradas à comunidade.',
    detail: 'Integração escola-comunidade e formação cidadã.',
    image: 'cards-de-projetos-01',
    category: 'Educação & Cultura',
  },
  {
    title: 'Cidades Sustentáveis',
    text: 'Iniciativas de mobilidade, resíduos e energia limpa.',
    detail: 'Resíduos, energia e mobilidade com foco em ODS.',
    image: 'cards-de-projetos-02',
    category: 'Meio Ambiente',
  },
  {
    title: 'Ação Solidária',
    text: 'Campanhas de arrecadação e assistência social.',
    detail: 'Campanhas de arrecadação, alimentação e saúde.',
    image: 'cards-de-projetos-03',
    category: 'Cidadania',
  },
];

export const areas = [
  ['Educação & Cultura', 'Formação, pesquisa e produção cultural.'],
  ['Saúde & Bem-estar', 'Ações complementares às políticas públicas.'],
  ['Meio Ambiente', 'Conservação, reciclagem e clima.'],
  ['Desenvolvimento Social', 'Geração de renda e inclusão.'],
  ['Inovação & Tecnologia', 'Tecnologias alternativas e dados.'],
  ['Direitos & Cidadania', 'Defesa de direitos e assessoria jurídica.'],
  ['Esporte', 'Projetos esportivos e educação corporal.'],
  ['Desenvolvimento Urbano', 'Infraestrutura, mobilidade e urbanismo.'],
];

export const purposes = [
  'Estudos e pesquisas sociológicas, históricas e antropológicas',
  'Ensino, pesquisa e ações socioambientais',
  'Promoção da paz, ética, cidadania e qualidade de vida',
  'Modelos socioprodutivos e microcrédito',
  'Desenvolvimento local, regional e nacional',
  'Pesquisas de opinião e tecnologias alternativas',
  'Assistência social, educação e saúde gratuitas',
  'Segurança alimentar e ambiental',
  'Voluntariado e combate à pobreza',
  'Defesa de direitos e assessoria jurídica',
  'Projetos esportivos e desenvolvimento urbano',
];

export const news = [
  [
    'Programa Educação para a Cidadania e Sustentabilidade',
    'Iniciativa federal reforça temas da BNCC e incentiva parcerias entre escolas, famílias e comunidade.',
  ],
  [
    'Sistema Nacional de Educação segue para sanção',
    'Projeto estabelece cooperação entre entes federativos na educação brasileira.',
  ],
  [
    'Editais sociais destinam recursos a projetos regionais',
    'Recursos não reembolsáveis para iniciativas de inclusão e desenvolvimento regional.',
  ],
];

export const publications = [
  ['Relatório Técnico', 'Estudo de impacto de projetos socioambientais.'],
  ['Pesquisa de Opinião', 'Percepções de comunidades sobre cidadania ativa.'],
  ['Artigo Acadêmico', 'Modelos socioprodutivos e inclusão produtiva.'],
];

export const institutionalDocuments = [
  {
    title: 'Comprovante de Inscrição no CNPJ',
    text: 'Cartão CNPJ 29.992.737/0001-10 emitido pela Receita Federal do Brasil.',
    path: '/assets/img/cnpj.pdf',
    type: 'PDF',
  },
  {
    title: 'Estatuto Social Consolidado',
    text: 'Estatuto Social registrado da Associação Nacional União — AUNI.',
    path: '/assets/img/estatuto-social.pdf',
    type: 'PDF',
  },
  {
    title: 'Painel Discricionárias AUNI (PDF)',
    text: 'Painel geral das parcerias e emendas discricionárias vinculadas à AUNI.',
    path: '/assets/img/painel-discricionarias-auni.pdf',
    type: 'PDF',
  },
  {
    title: 'Painel de Parcerias e Discricionárias — 07/04/2026 (PDF)',
    text: 'Painel atualizado em 07/04/2026 com detalhamento de instrumentos discricionários e legais.',
    path: '/assets/img/discricionarias-legais-paineis-parcerias-auni-07-04-26.pdf',
    type: 'PDF',
  },
  {
    title: 'Transparência AUNI — Consolidado Financeiro (XLSX)',
    text: 'Planilha oficial de prestação de contas, liberações e movimentações financeiras (Transferegov).',
    path: '/uploads/transparencia/transparencia-auni.xlsx',
    type: 'XLSX',
  },
  {
    title: 'Transparência AUNI — Extrato Resumido (XLSX)',
    text: 'Planilha complementar com dados sintéticos da parceria AUNI.',
    path: '/assets/img/transparencia-auni.xlsx',
    type: 'XLSX',
  },
  {
    title: 'Painel Discricionárias e Legais — 07/04/2026 (XLSX)',
    text: 'Dados tabulados em XLSX das parcerias e emendas discricionárias da AUNI.',
    path: '/assets/img/discricionarias-legais-paineis-parcerias-auni-07-04-26.xlsx',
    type: 'XLSX',
  },
];

export const projectDocuments = [
  {
    project: 'Movimenta Minas',
    title: 'Termo de Fomento nº 989979/2025 — Movimenta Minas',
    text: 'Ministério do Esporte · Valor Global: R$ 980.000,00 · Associação Nacional União — AUNI.',
    path: '/assets/img/termo-de-fomento-989979-2025-associacao-nacional-uniao-auni-989979.pdf',
    type: 'PDF',
  },
  {
    project: 'Movimenta Minas',
    title: 'Publicação no Diário Oficial da União — Termo nº 989979/2025',
    text: 'Extrato oficial publicado no DOU referente ao Projeto Movimenta Minas (AUNI 989979).',
    path: '/assets/img/publicacao-dou-associacao-nacional-uniao-auni-989979.pdf',
    type: 'PDF',
  },
];

export const documents = [...institutionalDocuments, ...projectDocuments];

export const notices = [
  {
    id: 1,
    deadline: '2026-07-23T12:00:00-03:00',
    display: '23/07/2026 às 12h00',
  },
  {
    id: 2,
    deadline: '2026-07-23T12:00:00-03:00',
    display: '23/07/2026 às 12h00',
  },
  {
    id: 3,
    deadline: '2026-07-27T16:00:00-03:00',
    display: '27/07/2026 às 16h00',
  },
  {
    id: 4,
    deadline: '2026-07-28T10:00:00-03:00',
    display: '28/07/2026 às 10h00',
  },
];
