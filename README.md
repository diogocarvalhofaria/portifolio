# Portfólio — Diogo Faria

Portfólio pessoal para posicionamento como Desenvolvedor Backend, com foco em APIs escaláveis, arquitetura de software e observabilidade.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4** (config CSS-first via `@theme`/`@plugin` em [app/globals.css](app/globals.css), sem `tailwind.config.js`)
- **@tailwindcss/typography** — usado na página de case study (`prose prose-invert`)
- Dark mode fixo (sem toggle, sem depender do SO — ver `viewport.colorScheme` em [app/layout.tsx](app/layout.tsx))

## Estrutura de pastas

```
app/
  layout.tsx                          # Fontes, metadata, viewport (dark fixo)
  page.tsx                            # Home: composição das seções
  globals.css                         # Tailwind v4 + tokens de cor
  projetos/
    integracao-vf-tray/page.tsx       # Case study dedicado (estilo blog técnico)

components/
  layout/
    site-header.tsx                   # Header sticky: nav por âncora + GitHub/LinkedIn
    site-footer.tsx                   # Footer: contato, GitHub, LinkedIn
  sections/                           # Blocos de conteúdo da home
    hero-section.tsx
    about-section.tsx
    experience-section.tsx
    projects-section.tsx
    skills-section.tsx
  ui/                                 # Átomos reutilizáveis
    project-card.tsx
    section-heading.tsx
    tech-badge.tsx
  case-study/                         # Específico da página de case study
    case-study-header.tsx
    case-study-highlight.tsx
    code-block.tsx

lib/
  types/                              # Tipagem do domínio de conteúdo
    project.ts
    experience.ts
  data/                                # Conteúdo (textos/dados), separado do JSX
    projects.ts
    experience.ts
    skills.ts
```

Princípio: `lib/data` guarda o conteúdo (o que muda com frequência); `components` guarda apresentação (o que muda raramente). Trocar o texto de um projeto ou item da timeline não deveria exigir tocar em JSX.

## Seções da Home (ordem atual)

Âncoras acessíveis via nav do header, funcionam a partir de qualquer rota (`/#id`):

1. **Hero** — headline focada em backend, arquitetura e observabilidade.
2. **Sobre** (`#sobre`) — trajetória: suporte Linux (2021) → Java/Spring + Jenkins/AWS → hoje NestJS/GraphQL na Loma, cursando especialização em Arquitetura e Infraestrutura de TI.
3. **Experiência** (`#experiencia`) — timeline: Loma Proteção Veicular (Fev/2025–presente) e Analista de Suporte → Desenvolvedor (Abr/2021–Jan/2025).
4. **Projetos** (`#projetos`) — um projeto em destaque + projetos de laboratório, ver abaixo.
5. **Skills** (`#skills`) — formato "Expectativa vs. Realidade": o jargão de LinkedIn ao lado do que de fato acontece no dia a dia (tom sincero/irônico).
6. **Footer** (`#contato`) — e-mail, GitHub, LinkedIn.

## Projetos

- **Integração B2B: Varejo Fácil ↔ Tray** (`featured: true`, `context: "freelance-client"`) — projeto real feito como freelancer para um cliente, **sem relação com o emprego atual**. Card na home linka para o case study completo em `/projetos/integracao-vf-tray`.
- **SaaS Multi-tenant** (`featured: false`, `context: "personal-lab"`) — laboratório pessoal em andamento (particionamento de dados, mensageria, isolamento por tenant), exibido como card compacto/secundário, tom deliberadamente mais humilde.

## Case study dedicado

`/projetos/integracao-vf-tray` é uma página de leitura técnica (estilo blog de engenharia), com o conteúdo do case (arquitetura, concorrência/performance, resiliência, segurança, observabilidade) transcrito em JSX semântico dentro de um container `prose prose-invert`, sem depender de parser de Markdown.

## Easter egg interativo

Na Hero, o botão "Tente roubar minha poltrona de cinema" ([components/ui/concorrencia-button.tsx](components/ui/concorrencia-button.tsx)) faz um `POST` para [app/api/concorrencia/route.ts](app/api/concorrencia/route.ts), uma Route Handler que simula uma race condition: 50% das vezes retorna `200` (lock garantido), 50% retorna `409 Conflict` (o "bot" chegou primeiro). É uma demonstração lúdica e literal do tema de concorrência do case study de VF ↔ Tray.

## Pendências conhecidas

- Nome da empresa do papel "Analista de Suporte → Desenvolvedor" (2021–2025) não foi informado — hoje o card de experiência não mostra nome de empresa nesse item.
- O projeto "SaaS Multi-tenant" ainda não tem página de case study própria (é só o card na home).
- Revisar copy final (tom, nome/handle) antes de publicar.

## Comandos

```bash
npm run dev      # ambiente de desenvolvimento
npm run build    # build de produção
npm run start    # roda o build de produção localmente
npm run lint     # checagem de lint
```
