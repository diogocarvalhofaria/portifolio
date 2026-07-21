import { Mail, MessageCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Oi Diogo! Vi seu portfólio e queria conversar sobre uma oportunidade.",
);

const CONTACT_LINKS = [
  {
    label: "Chamar no WhatsApp",
    href: `https://wa.me/5511995456630?text=${WHATSAPP_MESSAGE}`,
    icon: MessageCircle,
    variant: "primary" as const,
  },
  {
    label: "Enviar e-mail",
    href: "mailto:di.c.faria@gmail.com",
    icon: Mail,
    variant: "secondary" as const,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/diogo-faria-/",
    icon: LinkedinIcon,
    variant: "secondary" as const,
  },
  {
    label: "GitHub",
    href: "https://github.com/diogocarvalhofaria",
    icon: GithubIcon,
    variant: "secondary" as const,
  },
];

const VARIANT_STYLES: Record<"primary" | "secondary", string> = {
  primary:
    "border-amber-500 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20",
  secondary:
    "border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-zinc-50",
};

export function ContactSection() {
  return (
    <section
      id="contato"
      aria-label="Contato"
      className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6"
    >
      <div className="rounded-sm border border-zinc-800 bg-zinc-900/50 p-6 sm:p-10">
        <p className="font-mono text-sm text-amber-500">Contato</p>
        <h2 className="mt-2 max-w-xl font-mono text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          Gostou do meu trabalho? Vamos conversar.
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-400">
          Aberto a vagas de Desenvolvedor Backend e a projetos freelance. Sem
          formulário, sem enrolação — escolhe o canal que preferir.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {CONTACT_LINKS.map((link) => {
            const Icon = link.icon;
            const isExternal = link.href.startsWith("http");

            return (
              <a
                key={link.label}
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={`flex w-full items-center justify-center gap-2 rounded-sm border px-5 py-3 font-mono text-sm font-semibold transition-colors sm:w-auto ${VARIANT_STYLES[link.variant]}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
