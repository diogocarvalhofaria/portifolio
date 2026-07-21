import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CaseStudyHeader } from "@/components/case-study/case-study-header";
import { CaseStudyHighlight } from "@/components/case-study/case-study-highlight";
import { CodeBlock } from "@/components/case-study/code-block";

export const metadata: Metadata = {
  title: "Integração B2B: Varejo Fácil ↔ Tray · Diogo Faria",
  description:
    "Um ERP e um e-commerce que não se falavam, pedidos sumindo e um middleware pra apagar o incêndio.",
};

const RETRY_CODE = `async function withRetry<T>(
  fn: () => Promise<T>,
  { attempts = 3, baseDelayMs = 500 } = {},
): Promise<T> {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === attempts) throw error;
      await sleep(baseDelayMs * 2 ** (attempt - 1)); // backoff exponencial
    }
  }
  throw new Error('unreachable');
}

// uso real: se a Tray engasgar na hora de criar o pedido,
// tenta de novo sozinho antes de acordar alguém
await withRetry(() => trayApi.createOrder(payload));`;

export default function CaseStudyPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <CaseStudyHeader
          title="Integração B2B: Varejo Fácil ↔ Tray"
          summary="ERP e e-commerce que não se entendiam, pedido sumindo, estoque furado. Entrei no meio da briga com um middleware, filas e um bocado de paciência pra lidar com duas APIs que nunca foram feitas pra conversar entre si."
          stack={["NestJS", "TypeORM", "BullMQ", "Redis", "Docker"]}
        />

        <article className="prose prose-invert mx-auto w-full max-w-3xl px-4 pb-24 sm:px-6 prose-headings:font-mono prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-zinc-50 prose-h2:mt-14 prose-h2:text-xl prose-p:leading-relaxed prose-p:text-zinc-400 prose-strong:text-zinc-200 prose-code:font-mono prose-code:text-amber-400 prose-code:before:content-[''] prose-code:after:content-['']">
          <h2>O B.O.</h2>
          <p>
            O ERP (Varejo Fácil) e a loja (Tray) não se falavam. Cada um vivia
            no seu mundo, com sua própria API, seu próprio jeito de nomear
            campo e seu próprio conceito do que significa &quot;produto
            disponível&quot;. Resultado prático: pedido feito na loja não
            virava pedido no ERP, estoque desatualizado vendia produto que já
            tinha acabado, e cada uma dessas inconsistências virava um
            cliente puto perguntando cadê a encomenda dele.
          </p>

          <h2>A bala de prata</h2>
          <p>
            Construí um middleware que fica no meio da briga: cron jobs
            sincronizando catálogo, estoque e pedidos nos dois sentidos —
            uma carga diária de cerca de 5 mil produtos e 100 pedidos —, e
            uma camada de filas (BullMQ + Redis) garantindo que nada some se
            um dos dois lados cair no meio do processo. Nada de mágica —
            só alguém disposto a traduzir o &quot;dialeto&quot; de cada API
            pro outro lado entender.
          </p>

          <CaseStudyHighlight eyebrow="A treta real">
            <p>
              Escrever o fluxo feliz é a parte fácil. A treta de verdade foi
              aceitar que a Tray tem dia ruim — API lenta, timeout, 500 do
              nada — sem deixar isso travar o ciclo inteiro ou, pior, criar o
              mesmo pedido duas vezes no ERP.
            </p>
            <p>
              A solução não foi sofisticada: retry com backoff exponencial,
              timeout curto e um número máximo de tentativas antes de jogar o
              job pra dead-letter queue e seguir a vida.
            </p>
            <CodeBlock code={RETRY_CODE} />
            <p>
              É pouco código pra resolver um problema que, sem ele, vira
              plantão de madrugada.
            </p>
          </CaseStudyHighlight>

          <h2>O que sobrou disso</h2>
          <p>
            Hoje o pipeline roda de forma autônoma. A observabilidade com
            Grafana Loki e Promtail garante que qualquer engasgo de
            comunicação seja rastreado pelos logs de forma silenciosa, muito
            antes do cliente perceber.
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
