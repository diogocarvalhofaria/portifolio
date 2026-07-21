import { SectionHeading } from "@/components/ui/section-heading";

const REFERENCES = [
  {
    name: "Fábio Akita",
    description:
      "Pra lembrar que não existe mágica na programação, existem fundamentos, bits, bytes e sistemas operacionais. Minha vacina diária contra o hype vazio.",
  },
  {
    name: "YuriDev",
    description:
      "Pra dose de realidade em segurança. Ver como sistemas são invadidos e quebrados na prática me ajuda a construir back-ends blindados e não confiar em nenhum input.",
  },
  {
    name: "Mano Deyvin",
    description:
      "Pra sanidade mental. Rir do caos corporativo e dos códigos espaguete é essencial pra sobreviver na área.",
  },
];

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-label="Sobre mim"
      className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6"
    >
      <SectionHeading
        eyebrow="Sobre"
        title="Da linha de comando à arquitetura de APIs"
      />

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        Comecei em 2021 no suporte técnico em ambientes Linux, resolvendo
        problemas de infraestrutura no dia a dia. Dali, evoluí para
        desenvolvimento construindo uma base sólida em Java com Spring,
        automatizando pipelines de CI/CD com Jenkins e operando ambientes na
        AWS. Migrar depois para TypeScript e NestJS foi menos sobre trocar de
        linguagem e mais sobre confirmar que fundamento sólido atravessa
        ecossistema. Hoje, como Desenvolvedor Backend na Loma Proteção
        Veicular, construo APIs escaláveis com NestJS e GraphQL — e para
        consolidar essa visão de infraestrutura e performance, curso uma
        especialização em Arquitetura e Gestão de Infraestrutura de TI. Cada
        etapa dessa trajetória reforçou a mesma convicção: bom backend não
        termina no código, termina em produção, monitorado e resiliente.
      </p>

      <div className="mt-12 max-w-2xl border-t border-zinc-800 pt-8">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Stack de Consumo (Referências &amp; Sobrevivência)
        </h3>
        <ul className="mt-4 space-y-4">
          {REFERENCES.map((reference) => (
            <li key={reference.name}>
              <p className="font-mono text-sm font-semibold text-amber-500">
                {reference.name}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                {reference.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
