# Leandro Jessé — Desenvolvedor de produtos com IA

Sou barbeiro e construo sistemas a partir da dor real de quem usa: produtos em produção, com arquitetura clara, regras de negócio confiáveis e acesso seguro aos dados.

**Portfólio no ar:** https://portfolio-vert-alpha-h2mwblh056.vercel.app

## Produtos em produção

### Job & Comissões

SaaS multi-tenant para barbearias: agendamento público em 4 passos, agenda, clientes, comissões, vales, relatórios, fidelidade por selos com Google Wallet e cobrança por assinatura via Asaas.

![Painel de comissões do Job & Comissões com dados de demonstração](https://raw.githubusercontent.com/leorecoa/Job-e-Comiss-es/main/docs/assets/painel-comissoes.svg)

*Captura com dados de demonstração.*

- Site: https://www.jobecomissoes.com.br
- Repositório: https://github.com/leorecoa/Job-e-Comiss-es
- Stack: React, TypeScript, Supabase, PostgreSQL, Vercel

### LeiaNota

Documentos e contas a pagar com conferência humana: lê notas e boletos, organiza fornecedor, valor e vencimento para a equipe aprovar, barra duplicidade e mantém os documentos pesquisáveis com fontes.

![Contas a pagar do LeiaNota com dados fictícios](https://raw.githubusercontent.com/leorecoa/LeiaNota/main/docs/assets/contas-a-pagar-desktop.png)

*Captura com dados fictícios.*

- Produção: https://leianota.onrender.com
- Repositório: https://github.com/leorecoa/LeiaNota
- Stack: React, TypeScript, FastAPI, Supabase, PostgreSQL

## Outros projetos

- **Mansão Maromba** — e-commerce com catálogo, carrinho, checkout protegido, autenticação Google, histórico de pedidos e regras de segurança no Supabase. https://github.com/leorecoa/Projeto-Site-Mansao-Maromba
- **clinic-system** — API com FastAPI, PostgreSQL e Docker para estudo de backend, endpoints REST e ambiente containerizado. https://github.com/leorecoa/clinic-system

## Stack

| Camada | Tecnologias |
| --- | --- |
| Interface | React, TypeScript, Tailwind CSS |
| Build | Vite |
| Animações | Framer Motion |
| Ícones | Lucide React |
| Backend em projetos | FastAPI |
| Dados em projetos | Supabase, PostgreSQL |
| Infra em projetos | Docker, Vercel |

## Este portfólio

- Interface responsiva, interativa e acessível: foco visível, navegação por teclado, rótulos ARIA e suporte a movimento reduzido. Capturas de produto exibidas inteiras, sem corte lateral, no hero e nos cartões de projetos.
- Seções de apresentação, processo, stack, projetos, estudos de caso e contato.
- PWA com manifest, favicon e ícones na identidade editorial, cartão de compartilhamento próprio (1200×630) e página pública de privacidade.
- SEO com metadados, Open Graph/Twitter Card, dados estruturados, robots.txt e sitemap.xml.

## Como executar

```bash
npm install
npm run dev
```

## Qualidade

```bash
npm run lint
npm run test:run
npm run build
```

ESLint para análise estática, Vitest e React Testing Library para testes automatizados e Vite para build de produção. Merge somente com CI totalmente verde.

Cabeçalhos de segurança definidos em `vercel.json` (política de conteúdo restrita às origens usadas, sem incorporação em quadros de terceiros, política de referência e de permissões), arquivos `.env` fora do repositório e fluxo de integração contínua com permissão somente de leitura e ações fixadas por revisão.

## Contato

- LinkedIn: https://www.linkedin.com/in/leandro-jesse-dev/
- GitHub: https://github.com/leorecoa
- Privacidade: `/privacy.html`
