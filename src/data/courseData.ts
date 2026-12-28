export type ModuleCategory = 'todos' | 'procurement' | 'operacoes' | 'gestao';

export interface CourseModule {
  id: number;
  number: string;
  title: string;
  summary: string;
  category: Exclude<ModuleCategory, 'todos'>;
  categoryLabel: string;
  topics: string[];
  iconName:
    | 'compass'
    | 'shopping-cart'
    | 'handshake'
    | 'boxes'
    | 'warehouse'
    | 'truck'
    | 'layers'
    | 'table'
    | 'bar-chart';
}

export interface EconomySector {
  id: string;
  title: string;
  description: string;
  iconName: 'anchor' | 'truck' | 'briefcase' | 'warehouse' | 'factory' | 'store';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COURSE_IMAGES = {
  heroLisboa: {
    src: '/src/assets/images/hero_porto_lisboa_1798458810839.jpg',
    alt: 'Porto de Lisboa no estuário do Tejo com gruas, navio de carga e contentores marítimos ao final da tarde em Portugal',
    caption: 'Porto de Lisboa · Estuário do Tejo',
  },
  portoLeixoes: {
    src: '/src/assets/images/porto_leixoes_contentores_1798458811673.jpg',
    alt: 'Terminal de contentores do Porto de Leixões no norte de Portugal com camiões articulados alinhados e quebra-mar atlântico',
    caption: 'Porto de Leixões · Terminal de Contentores e Carga Rodoviária',
  },
  armazemPortugal: {
    src: '/src/assets/images/armazem_logistico_equipa_1798458812176.jpg',
    alt: 'Armazém moderno em Portugal com corredores identificados, empilhador operado por profissional negro e supervisora negra e coordenador branco a rever inventário',
    caption: 'Centro Logístico · Controlo de Inventário e Movimentação Interna',
  },
  equipaLisboa: {
    src: '/src/assets/images/equipa_procurement_lisboa_1798458812571.jpg',
    alt: 'Equipa diversa de profissionais negros e brancos de logística e procurement numa sala de reuniões em Lisboa com vista sobre o rio Tejo',
    caption: 'Equipa de Procurement · Análise de Fornecedores e Operações em Lisboa',
  },
  corredorSetubal: {
    src: '/src/assets/images/transporte_corredor_setubal_1798458813239.jpg',
    alt: 'Camiões de transporte de mercadorias a circular na autoestrada costeira perto de Setúbal e Sines ao pôr do sol em Portugal',
    caption: 'Corredor de Distribuição · Eixo Setúbal–Sines',
  },
  estudoOnline: {
    src: '/src/assets/images/estudo_online_portugal_1798458814393.jpg',
    alt: 'Homem negro e mulher branca em Portugal a acompanhar aulas online através de computador portátil, tablet e telemóvel num espaço luminoso',
    caption: 'Formação Online · Estudo Flexível em Computador, Tablet e Telemóvel',
  },
} as const;

export const ECONOMY_SECTORS: EconomySector[] = [
  {
    id: 'portos',
    title: 'Portos e transportes marítimos',
    description:
      'Operações portuárias, contentorização e escoamento de mercadorias nos principais polos atlânticos nacionais, como Lisboa, Leixões, Sines e Setúbal.',
    iconName: 'anchor',
  },
  {
    id: 'transportes',
    title: 'Transportes e distribuição',
    description:
      'Planeamento de rotas rodoviárias, coordenação de frotas, plataformas de trânsito e entregas pontuais em todo o território continental e ilhas.',
    iconName: 'truck',
  },
  {
    id: 'compras',
    title: 'Compras e aprovisionamento',
    description:
      'Seleção criteriosa de fornecedores, emissão de pedidos de cotação, análise de propostas e garantia de continuidade no fornecimento empresarial.',
    iconName: 'briefcase',
  },
  {
    id: 'armazens',
    title: 'Gestão de armazéns',
    description:
      'Receção, conferência, arrumação em estanteria, preparação de encomendas (picking) e expedição organizada com segurança e rigor.',
    iconName: 'warehouse',
  },
  {
    id: 'industria',
    title: 'Indústria e produção',
    description:
      'Aprovisionamento de matérias-primas, planeamento de necessidades de materiais e articulação permanente entre armazém e linhas fabris.',
    iconName: 'factory',
  },
  {
    id: 'comercio',
    title: 'Comércio e distribuição',
    description:
      'Reposição de lojas e supermercados, gestão de ruturas de stock, distribuição para comércio eletrónico e logística inversa de devoluções.',
    iconName: 'store',
  },
];

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 1,
    number: '01',
    title: 'Fundamentos de Logística e Procurement',
    summary:
      'Compreenda a visão integrada da cadeia de abastecimento e o papel estratégico das compras e das operações no funcionamento das empresas.',
    category: 'procurement',
    categoryLabel: 'Base Estratégica',
    iconName: 'compass',
    topics: [
      'Conceitos essenciais da cadeia de abastecimento (Supply Chain)',
      'Diferença prática entre logística, compras e aprovisionamento',
      'Fluxos físicos, financeiros e de informação numa empresa',
      'Enquadramento das operações no tecido empresarial português',
    ],
  },
  {
    id: 2,
    number: '02',
    title: 'Gestão de Compras e Aquisições',
    summary:
      'Domine as etapas do ciclo de compras, desde a identificação da necessidade interna até à encomenda, receção e validação da fatura.',
    category: 'procurement',
    categoryLabel: 'Procurement',
    iconName: 'shopping-cart',
    topics: [
      'Requisição interna, consulta ao mercado e quadros comparativos',
      'Critérios objetivos para seleção e avaliação de fornecedores',
      'Emissão, acompanhamento e controlo de notas de encomenda',
      'Prevenção de erros documentais e desvios de fornecimento',
    ],
  },
  {
    id: 3,
    number: '03',
    title: 'Negociação com Fornecedores',
    summary:
      'Desenvolva métodos estruturados para preparar reuniões, negociar preços, prazos de entrega e condições contratuais equilibradas.',
    category: 'procurement',
    categoryLabel: 'Procurement',
    iconName: 'handshake',
    topics: [
      'Preparação de dados, alternativas e objetivos antes de negociar',
      'Negociação de preço, prazos de pagamento e níveis de serviço',
      'Gestão de objeções e construção de relações de longo prazo',
      'Acompanhamento de acordos e renegociação periódica',
    ],
  },
  {
    id: 4,
    number: '04',
    title: 'Gestão de Stocks e Inventários',
    summary:
      'Aprenda a manter o equilíbrio entre disponibilidade de produto e capital imobilizado, evitando excessos e ruturas de stock.',
    category: 'gestao',
    categoryLabel: 'Gestão e Análise',
    iconName: 'boxes',
    topics: [
      'Classificação ABC para priorização de artigos em armazém',
      'Cálculo de stock mínimo, stock de segurança e ponto de encomenda',
      'Métodos de contagem cíclica e inventário físico rigoroso',
      'Controlo de prazos de validade e critérios FIFO e FEFO',
    ],
  },
  {
    id: 5,
    number: '05',
    title: 'Organização de Armazéns',
    summary:
      'Conheça as boas práticas de layout, endereçamento, receção, picking e expedição adotadas em centros logísticos modernos.',
    category: 'operacoes',
    categoryLabel: 'Operações',
    iconName: 'warehouse',
    topics: [
      'Estruturação física do armazém e definição de zonas operacionais',
      'Processos de receção, conferência quantitativa e qualitativa',
      'Sistemas de endereçamento e preparação eficiente de encomendas',
      'Noções de segurança operacional e organização no local de trabalho',
    ],
  },
  {
    id: 6,
    number: '06',
    title: 'Transporte e Distribuição',
    summary:
      'Entenda os diferentes modos de transporte, o planeamento de cargas e a coordenação de entregas entre armazém e cliente final.',
    category: 'operacoes',
    categoryLabel: 'Operações',
    iconName: 'truck',
    topics: [
      'Características do transporte rodoviário, marítimo, aéreo e ferroviário',
      'Consolidação de cargas, rotas e prazos de trânsito',
      'Documentação essencial de transporte e guia de remessa',
      'Acompanhamento de entregas, incidências e logística inversa',
    ],
  },
  {
    id: 7,
    number: '07',
    title: 'Gestão de Materiais',
    summary:
      'Aprenda a classificar, codificar e planear materiais de forma organizada para apoiar equipas de produção, manutenção e operações.',
    category: 'operacoes',
    categoryLabel: 'Operações',
    iconName: 'layers',
    topics: [
      'Padronização, catalogação e codificação clara de artigos',
      'Articulação entre previsões de consumo e aprovisionamento',
      'Redução de desperdícios e controlo de artigos obsoletos',
      'Sincronização de materiais com as necessidades operacionais',
    ],
  },
  {
    id: 8,
    number: '08',
    title: 'Excel Aplicado à Logística',
    summary:
      'Adquira competências práticas em folhas de cálculo para analisar stocks, comparar propostas de fornecedores e acompanhar indicadores.',
    category: 'gestao',
    categoryLabel: 'Gestão e Análise',
    iconName: 'table',
    topics: [
      'Organização de bases de dados de artigos, fornecedores e encomendas',
      'Fórmulas essenciais para análise rápida de stocks e desvios',
      'Utilização de tabelas dinâmicas para relatórios claros',
      'Construção de mapas de controlo de compras e prazos de entrega',
    ],
  },
  {
    id: 9,
    number: '09',
    title: 'Controlo de Custos e Operações',
    summary:
      'Compreenda os principais custos logísticos e aprenda a acompanhar indicadores de desempenho para fundamentar decisões de melhoria.',
    category: 'gestao',
    categoryLabel: 'Gestão e Análise',
    iconName: 'bar-chart',
    topics: [
      'Identificação de custos de aquisição, armazenagem e transporte',
      'Indicadores fundamentais de desempenho operacional (KPIs)',
      'Leitura de relatórios periódicos para deteção de ineficiências',
      'Priorização de melhorias práticas no dia a dia da operação',
    ],
  },
];

export const MODULE_FILTERS: { id: ModuleCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os 9 módulos' },
  { id: 'procurement', label: 'Compras e Procurement' },
  { id: 'operacoes', label: 'Armazém e Transporte' },
  { id: 'gestao', label: 'Stocks, Excel e Custos' },
];

export const LEARNING_OUTCOMES: string[] = [
  'Compreender o funcionamento da cadeia de abastecimento.',
  'Aprender a organizar e controlar inventários.',
  'Desenvolver conhecimentos de compras e aprovisionamento.',
  'Compreender processos de negociação com fornecedores.',
  'Aprender a acompanhar operações de transporte e distribuição.',
  'Desenvolver competências em Excel aplicado à logística.',
  'Conhecer processos utilizados em armazéns e empresas.',
];

export const TARGET_AUDIENCE: { number: string; title: string; description: string }[] = [
  {
    number: '01',
    title: 'Pessoas que procuram desenvolver competências profissionais',
    description:
      'Ideal para quem pretende adquirir conhecimentos práticos e estruturados valorizados em múltiplos setores de atividade.',
  },
  {
    number: '02',
    title: 'Estudantes',
    description:
      'Complemento objetivo para alunos de gestão, economia, comércio, engenharia ou áreas técnicas que procuram visão operacional.',
  },
  {
    number: '03',
    title: 'Pessoas à procura de novas oportunidades de trabalho',
    description:
      'Ajuda a consolidar vocabulário, métodos e noções reais do setor para se preparar com maior segurança para entrevistas e candidaturas.',
  },
  {
    number: '04',
    title: 'Trabalhadores que pretendem melhorar os seus conhecimentos',
    description:
      'Para profissionais que já atuam em armazém, administrativo ou distribuição e desejam organizar e ampliar a sua base técnica.',
  },
  {
    number: '05',
    title: 'Empreendedores',
    description:
      'Apoia pequenos e médios empresários na organização de compras, fornecedores, stocks e custos de distribuição do próprio negócio.',
  },
  {
    number: '06',
    title: 'Pessoas interessadas em logística, compras e aprovisionamento',
    description:
      'Um percurso direto e acessível para conhecer por dentro o funcionamento real de uma área central da economia.',
  },
];

export const STUDY_HIGHLIGHTS: { title: string; description: string }[] = [
  {
    title: '100% online',
    description: 'Sem deslocações obrigatórias nem horários fixos para acompanhar as sessões.',
  },
  {
    title: 'Vídeo-aulas gravadas',
    description: 'Acompanhe cada módulo com clareza e reveja os conceitos sempre que necessitar.',
  },
  {
    title: 'Estude ao seu próprio ritmo',
    description: 'Organize o seu calendário de estudo de acordo com a sua disponibilidade profissional ou pessoal.',
  },
  {
    title: 'Acesso através do telemóvel ou computador',
    description: 'Interface preparada para assistir comodamente no computador portátil, tablet ou smartphone.',
  },
  {
    title: 'Aprenda a partir de casa ou de qualquer lugar',
    description: 'Apenas necessita de uma ligação à internet para continuar a sua aprendizagem.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'como-funciona',
    question: 'Como funciona esta formação?',
    answer:
      'Trata-se de uma formação online organizada em 9 módulos sequenciais de Logística e Procurement, apresentados através de vídeo-aulas gravadas. Pode percorrer os conteúdos de forma estruturada e rever as explicações ao seu ritmo.',
  },
  {
    id: 'aulas-online',
    question: 'As aulas são online?',
    answer:
      'Sim. Toda a formação é realizada em formato 100% online, com vídeo-aulas gravadas, sem necessidade de presença física em sala de aula.',
  },
  {
    id: 'telemovel',
    question: 'Posso estudar através do telemóvel?',
    answer:
      'Sim. Pode aceder às aulas tanto a partir de um telemóvel como de um tablet ou computador, utilizando uma ligação à internet.',
  },
  {
    id: 'conhecimentos-previos',
    question: 'Preciso de ter conhecimentos prévios?',
    answer:
      'Não. O programa começa pelos fundamentos de logística e procurement no Módulo 1 e avança de forma gradual para compras, negociação, stocks, armazéns, transporte, materiais, Excel aplicado e controlo de custos.',
  },
  {
    id: 'duracao-acesso',
    question: 'Durante quanto tempo posso estudar?',
    answer:
      'Pode estudar ao seu próprio ritmo, ajustando as aulas à sua disponibilidade diária. As condições exatas de prazo de acesso são apresentadas de forma transparente na página de checkout antes da conclusão da compra.',
  },
  {
    id: 'como-recebo-acesso',
    question: 'Como recebo o acesso?',
    answer:
      'Após a confirmação efetiva do pagamento pela plataforma de checkout, recebe as instruções de acesso através do endereço de correio eletrónico indicado no momento da inscrição.',
  },
  {
    id: 'pagamento',
    question: 'Como posso efetuar o pagamento?',
    answer:
      'O pagamento único de 9,00 € é processado diretamente na página segura de checkout externo. Os métodos de pagamento disponíveis para Portugal são exibidos de forma clara nessa mesma etapa, antes de finalizar o pedido.',
  },
];
