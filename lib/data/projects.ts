import type { Project } from "@/lib/types/project";

export const projects: Project[] = [
  {
    slug: "integracao-vf-tray",
    name: "Integração B2B: Varejo Fácil ↔ Tray",
    tagline:
      "O ERP e o e-commerce não se falavam. Assumi esse BO como freelancer e construí um middleware com filas (BullMQ + Redis) pra atuar como tradutor, segurar a bronca quando a API de destino caía e garantir que nenhum pedido se perdesse no limbo.",
    description:
      "Cliente freelance meu, sem nenhuma relação com o emprego atual — só eu, o ERP emburrado e a Tray fazendo greve de API. Cron jobs sincronizam catálogo, estoque e pedidos nos dois sentidos, numa carga diária de cerca de 5 mil produtos e 100 pedidos, e a fila garante que uma instabilidade temporária não vire pedido perdido ou estoque fantasma. A observabilidade com Grafana Loki e Promtail garante que qualquer engasgo de comunicação seja rastreado pelos logs, muito antes do cliente perceber.",
    category: "b2b-integration",
    context: "freelance-client",
    featured: true,
    architectureHighlights: [
      "Sincronização diária de ~5 mil produtos e 100 pedidos entre ERP e e-commerce, via cron",
      "Filas (BullMQ + Redis) no lugar de chamada síncrona direta",
      "Retry com backoff quando a API de destino cai",
      "Observabilidade com Grafana Loki + Promtail sobre logs estruturados",
    ],
    stack: ["NestJS", "TypeORM", "BullMQ", "Redis", "Grafana Loki", "Docker"],
    status: "live",
    caseStudyHref: "/projetos/integracao-vf-tray",
  },
  {
    slug: "zappbeleza",
    name: "ZappBeleza (SaaS Multi-tenant)",
    tagline:
      "Construindo a arquitetura de um sistema de gestão de agendamentos do zero, integrado via WhatsApp. Como exige isolamento rigoroso de inquilinos (tenants), uso esse SaaS como meu laboratório prático de Arquitetura Hexagonal, CQRS e DDD. O objetivo é manter as regras de negócio blindadas, já que na vida real nem sempre dá tempo de fazer isso.",
    description:
      "Mais de um salão dividindo a mesma base sem um enxergar dado do outro — isolamento de tenant aqui não é feature, é pré-requisito. Uso esse projeto pra praticar Arquitetura Hexagonal e DDD de verdade: regra de negócio isolada de framework e de I/O, com CQRS separando escrita de leitura pesada de agenda. O WhatsApp é só a porta de entrada; a complexidade de verdade mora nas camadas de baixo.",
    category: "saas",
    context: "personal-lab",
    featured: false,
    architectureHighlights: [
      "Arquitetura Hexagonal: regra de negócio isolada de framework e I/O",
      "CQRS separando escrita de leitura pesada (agenda, disponibilidade)",
      "Isolamento rigoroso de dados entre tenants na mesma base",
      "Bot de WhatsApp como canal de agendamento",
    ],
    stack: ["Node.js", "NestJS", "PostgreSQL", "Redis", "WhatsApp API"],
    status: "in-progress",
  },
  {
    slug: "analisador-financeiro-ia",
    name: "Analisador Financeiro com IA",
    tagline:
      "Um laboratório provando que IA serve pra mais do que gerar texto. O sistema lê e categoriza extratos bancários, mas com o back-end ditando as regras de arquitetura rígidas pra não expor dados confidenciais na rede.",
    description:
      "O modelo de IA entra só pra interpretar e categorizar lançamentos — toda decisão sobre o que trafega pra fora, o que fica em log e o que nunca sai do back-end é arquitetura, não é feature de IA. Dado financeiro sensível não vira prompt de API de terceiro sem necessidade real.",
    category: "ai-automation",
    context: "personal-lab",
    featured: false,
    architectureHighlights: [
      "Categorização automática de lançamentos via LLM",
      "Back-end dita regras rígidas do que é exposto ao modelo",
      "Pipeline de parsing do extrato antes de qualquer chamada de IA",
    ],
    stack: ["Node.js", "NestJS", "PostgreSQL", "LLM API"],
    status: "in-progress",
  },
];
