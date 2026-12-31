export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  repositoryUrl: string;
  siteUrl?: string;
  status: string;
  stack: string[];
  problem: string;
  solution: string;
  highlights: string[];
  technicalDecisions: string[];
  outcome: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'job-e-comissoes',
    title: 'Job & Comissões',
    subtitle: 'SaaS multi-tenant para barbearias: agenda, comissões, fidelidade por selos e cobrança por assinatura.',
    repositoryUrl: 'https://github.com/leorecoa/Job-e-Comiss-es',
    siteUrl: 'https://www.jobecomissoes.com.br',
    status: 'Em produção — piloto controlado',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'RLS', 'Google Wallet', 'Asaas'],
    problem: 'Donos de barbearia perdem cliente por esquecimento, respondem WhatsApp com cliente na cadeira e fecham comissão na memória, sem separar os dados de cada loja.',
    solution: 'Agendamento público em 4 passos com a cara da barbearia, agenda e clientes por loja, comissões e vales, fechamento do mês, cartão de selos que o cliente salva na Google Wallet e agenda direto dele, e cobrança por assinatura.',
    highlights: ['Agendamento público com a identidade da barbearia', 'Agenda, clientes e equipe por loja', 'Comissões, vales e fechamento do mês', 'Fidelidade por selos com Google Wallet', 'Confirmação por e-mail com a cara da loja', 'Cobrança por assinatura via Asaas'],
    technicalDecisions: ['Isolamento multi-tenant com RLS no PostgreSQL', 'Segredos somente em variáveis de ambiente no servidor', 'Webhook de pagamento com conferência de valor e idempotência', 'Merge somente com CI verde e conferência em produção'],
    outcome: 'Produto em produção em piloto controlado, com cobrança real validada de ponta a ponta e cartão de fidelidade aprovado na Google Wallet. Abertura comercial ampla é decisão de negócio, não pendência técnica.',
  },
  {
    slug: 'leianota',
    title: 'LeiaNota',
    subtitle: 'Documentos e contas a pagar com conferência humana, para equipes financeiras e escritórios de contabilidade.',
    repositoryUrl: 'https://github.com/leorecoa/LeiaNota',
    siteUrl: 'https://leianota.onrender.com',
    status: 'Em produção — piloto pago em preparação',
    stack: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'PostgreSQL', 'Render'],
    problem: 'Contas a pagar ainda vivem em planilha: nota e boleto chegam, alguém digita fornecedor, valor e vencimento na mão e o documento some quando precisam conferir.',
    solution: 'O sistema lê o documento, organiza os campos para a equipe conferir e aprovar, barra duplicidade, mantém tudo pesquisável com a fonte e exporta para o fluxo financeiro.',
    highlights: ['Leitura de notas e boletos em PDF', 'Conferência humana antes de aprovar', 'Bloqueio de documento duplicado', 'Busca nos documentos com fontes', 'Exportação dos dados aprovados'],
    technicalDecisions: ['Extração determinística com revisão humana, sem prometer precisão que não foi medida em documento real', 'Isolamento por organização', 'Sessão com cookie httpOnly', 'Páginas públicas de termos, privacidade e suporte'],
    outcome: 'Produto no ar com login, upload, contas a pagar e exportação provados com dados fictícios declarados. O próximo passo é o piloto pago medindo tempo e precisão em documentos reais.',
  },
  {
    slug: 'mansao-maromba',
    title: 'Mansão Maromba',
    subtitle: 'E-commerce com catálogo, carrinho, checkout autenticado e histórico de pedidos.',
    repositoryUrl: 'https://github.com/leorecoa/Projeto-Site-Mansao-Maromba',
    status: 'Projeto funcional',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'Zustand', 'React Router', 'TanStack Query'],
    problem: 'Um e-commerce precisa manter navegação fluida enquanto protege checkout, estoque e dados de pedidos associados ao usuário autenticado.',
    solution: 'A aplicação organiza catálogo, carrinho e autenticação Google, conduz o checkout protegido e disponibiliza histórico de pedidos para o cliente.',
    highlights: ['Catálogo de produtos', 'Carrinho', 'Checkout autenticado', 'Login Google', 'Histórico de pedidos', 'Controle de estoque'],
    technicalDecisions: ['Zustand gerencia o estado local do carrinho', 'TanStack Query coordena dados remotos e cache', 'Uma função SQL cria o pedido de forma centralizada', 'RLS protege pedidos, produtos e reviews'],
    outcome: 'O projeto implementa o fluxo essencial de compra e conecta estado de interface, autenticação e regras de persistência no Supabase.',
  },
  {
    slug: 'clinic-system',
    title: 'Clinic System',
    subtitle: 'Base de API para clínica com FastAPI, PostgreSQL e ambiente Docker reproduzível.',
    repositoryUrl: 'https://github.com/leorecoa/clinic-system',
    status: 'Base backend em evolução',
    stack: ['FastAPI', 'PostgreSQL', 'Docker Compose', 'PgAdmin'],
    problem: 'O estudo de um backend clínico precisa de uma base reproduzível para API e persistência antes da expansão das regras do domínio.',
    solution: 'O projeto estrutura a API FastAPI e um ambiente Docker Compose com PostgreSQL e PgAdmin para desenvolvimento e verificação da integração.',
    highlights: ['API backend', 'Ambiente Docker Compose', 'PostgreSQL', 'Teste de conexão com banco'],
    technicalDecisions: ['Containers padronizam a execução local', 'PostgreSQL fornece a camada relacional', 'PgAdmin facilita inspeção durante o desenvolvimento', 'Teste de conexão valida a infraestrutura inicial'],
    outcome: 'A entrega atual é uma fundação backend verificável para evoluir entidades, endpoints e regras de um sistema clínico.',
  },
];
