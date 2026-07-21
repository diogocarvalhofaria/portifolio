export interface Skill {
  topic: string;
  expectation: string;
  reality: string;
}

export const skills: Skill[] = [
  {
    topic: "Observabilidade",
    expectation: "Observabilidade com Datadog e Grafana.",
    reality:
      "Configuro tracing e agregação de logs (Grafana, Loki, Datadog) para rastrear o fluxo da requisição e achar a agulha no palheiro antes mesmo do cliente perceber que algo quebrou.",
  },
  {
    topic: "Arquitetura",
    expectation: "Estudos avançados em CQRS e Arquitetura Hexagonal.",
    reality:
      "Aprendendo a criar fronteiras blindadas no código para o sistema não desmoronar quando alguém do comercial tiver uma ideia mirabolante.",
  },
  {
    topic: "Mensageria",
    expectation: "Mensageria robusta com RabbitMQ e Kafka.",
    reality:
      "Descobri na prática que fila não é só jogar lá e esquecer. Configurar DLQ, retry com backoff exponencial e controle de concorrência é o que separa um sistema resiliente de um desastre em produção.",
  },
  {
    topic: "APIs",
    expectation: "APIs REST e GraphQL de nível enterprise.",
    reality:
      "Construo endpoints tipados de ponta a ponta e focados na regra de negócio. Arquitetura limpa para o código não virar um monólito espaguete, sempre com contratos claros no Swagger.",
  },
  {
    topic: "DevOps",
    expectation: "Cultura DevOps com AWS, Jenkins e pipelines de CI/CD impecáveis.",
    reality:
      "Pego uma máquina Linux zerada, configuro buckets, subo containers, e amarro tudo em pipelines CI/CD (seja Jenkins ou GitLab) para o deploy rolar liso e ninguém ter que acessar servidor.",
  },
  {
    topic: "Java & Ecossistema",
    expectation: "APIs corporativas com Java e Spring Boot.",
    reality:
      "Experiência real mantendo sistemas robustos, analisando logs de aplicações legadas e garantindo que o ecossistema enterprise rode sem gargalos.",
  },
  {
    topic: "Concorrência",
    expectation: "Especialista em performance e alta concorrência.",
    reality:
      "Aprendi, na base do bug em produção, que 'só bota um Promise.all ali' quase sempre é uma cilada.",
  },
  {
    topic: "Eventos",
    expectation: "Comunicação assíncrona com Webhooks e Event Emitters.",
    reality:
      "Desacoplando o código pra o sistema não travar o fluxo principal enquanto espera a boa vontade de uma API terceira lerda.",
  },
  {
    topic: "Tempo Real",
    expectation: "Server-Sent Events (SSE) e Redis.",
    reality:
      "Cache rápido, controle de concorrência e empurrando atualização pra tela do cliente em tempo real, sem o peso de um WebSocket bidirecional que ninguém ia usar de verdade.",
  },
];
