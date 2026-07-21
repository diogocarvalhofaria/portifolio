function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST() {
  await delay(300 + Math.random() * 700);

  const gotTheLock = Math.random() < 0.5;

  if (gotTheLock) {
    return Response.json(
      { message: "Boa! Você lidou com a concorrência e garantiu o lugar." },
      { status: 200 },
    );
  }

  return Response.json(
    {
      message:
        "Erro 409: o bot foi mais rápido e causou concorrência. É por isso que você precisa de mim cuidando das suas filas no RabbitMQ!",
    },
    { status: 409 },
  );
}
