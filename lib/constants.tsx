import { Project, ProcessStep, TechItem } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Job & Comissões",
    description: "SaaS multi-tenant para barbearias: agendamento público, agenda, clientes, comissões, vales, relatórios e fidelidade por selos com Google Wallet.",
    image: "https://raw.githubusercontent.com/leorecoa/Job-e-Comiss-es/main/docs/assets/painel-comissoes.svg",
    imageAlt: "Painel de comissões do Job & Comissões com dados de demonstração",
    imageCaption: "Captura com dados de demonstração",
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Google Wallet", "Asaas"],
    link: "https://github.com/leorecoa/Job-e-Comiss-es",
    siteUrl: "https://www.jobecomissoes.com.br"
  },
  {
    id: 2,
    title: "LeiaNota",
    description: "Documentos e contas a pagar com conferência humana: leitura de notas e boletos, aprovação da equipe, bloqueio de duplicidade e busca com fontes.",
    image: "https://raw.githubusercontent.com/leorecoa/LeiaNota/main/docs/assets/contas-a-pagar-desktop.png",
    imageAlt: "Tela de contas a pagar do LeiaNota com dados fictícios",
    imageCaption: "Captura com dados fictícios",
    tags: ["React", "TypeScript", "FastAPI", "Supabase", "PostgreSQL"],
    link: "https://github.com/leorecoa/LeiaNota",
    siteUrl: "https://leianota.onrender.com"
  },
  {
    id: 3,
    title: "Mansão Maromba",
    description: "E-commerce com catálogo, carrinho, checkout protegido, autenticação Google, histórico de pedidos e regras de segurança no Supabase.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
    tags: ["React", "TypeScript", "Supabase", "Auth", "RLS", "Vercel"],
    link: "https://github.com/leorecoa/Projeto-Site-Mansao-Maromba"
  },
  {
    id: 4,
    title: "clinic-system",
    description: "API com FastAPI, PostgreSQL e Docker para estudo de backend, endpoints REST, integração com banco e ambiente containerizado.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000",
    tags: ["FastAPI", "PostgreSQL", "Docker", "REST API"],
    link: "https://github.com/leorecoa/clinic-system"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Escopo",
    description: "Levantamento do problema, fluxos principais, regras de negócio e critérios claros para entregar valor sem complexidade desnecessária.",
    icon: "ListChecks",
    color: "from-blue-500 to-cyan-400",
    tags: ["Produto", "UX", "Regras"]
  },
  {
    title: "Arquitetura",
    description: "Organização de componentes, contratos de API, modelo de dados e controle de acesso antes da implementação.",
    icon: "Network",
    color: "from-purple-500 to-pink-500",
    tags: ["React", "FastAPI", "Supabase"]
  },
  {
    title: "Desenvolvimento",
    description: "Implementação com TypeScript, interfaces responsivas, lógica de negócio legível e integração segura com dados.",
    icon: "Code2",
    color: "from-cyan-400 to-emerald-400",
    tags: ["TypeScript", "Tailwind", "RLS"]
  },
  {
    title: "Validação",
    description: "Revisão de build, responsividade, acessibilidade básica e comportamento em produção antes do deploy.",
    icon: "ShieldCheck",
    color: "from-amber-400 to-orange-500",
    tags: ["Build", "Mobile", "Vercel"]
  }
];

export const TECH_STACK: TechItem[] = [
  { name: "React", icon: "Code2", color: "#61DAFB" },
  { name: "TypeScript", icon: "Code2", color: "#3178C6" },
  { name: "Tailwind CSS", icon: "Code2", color: "#38B2AC" },
  { name: "Vite", icon: "Zap", color: "#A855F7" },
  { name: "Framer Motion", icon: "Sparkles", color: "#FF0066" },
  { name: "FastAPI", icon: "Server", color: "#009688" },
  { name: "Supabase", icon: "Database", color: "#3ECF8E" },
  { name: "PostgreSQL", icon: "Database", color: "#336791" },
  { name: "Docker", icon: "Container", color: "#2496ED" },
  { name: "Git", icon: "Github", color: "#F05032" },
  { name: "Vercel", icon: "Rocket", color: "#FFFFFF" }
];
