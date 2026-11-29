const FEATURES = [
  {
    letter: "W",
    title: "Segurança da carteira",
    text: "Proteja sua carteira e colecione arte digital verificada com confiança.",
  },
  {
    letter: "C",
    title: "Criadores em destaque",
    text: "Conheça artistas, estúdios e comunidades que moldam a cultura digital na rede.",
  },
  {
    letter: "D",
    title: "Alertas de lançamentos",
    text: "Receba calendários de cunhagem, novidades de listas de acesso e análises do mercado.",
  },
];

export function FeatureStrip() {
  return (
    <section aria-labelledby="features-title" className="p-6">
      <h2 id="features-title" className="sr-only">
        Por que colecionar na Kurio
      </h2>

      <div className="grid gap-8 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="lg:border-r lg:border-accent/30 lg:pr-6"
          >
            <div
              aria-hidden="true"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-xl font-bold text-bg"
            >
              {f.letter}
            </div>
            <h3 className="mt-4 font-bold text-accent">{f.title}</h3>
            <p className="mt-2 text-sm text-muted">{f.text}</p>
          </div>
        ))}

        <div>
          <h3 className="font-bold">Antecipe-se ao próximo lançamento</h3>
          <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex">
            <label htmlFor="newsletter-email" className="sr-only">
              Seu e-mail
            </label>
            <input
              id="newsletter-email"
              type="email"
              disabled
              title="Inscrição indisponível nesta versão (fora do escopo)"
              placeholder="digite seu e-mail..."
              className="min-w-0 flex-1 bg-bg px-3 py-2 text-sm opacity-60"
            />
            <button
              type="submit"
              disabled
              title="Inscrição indisponível nesta versão (fora do escopo)"
              className="bg-accent px-4 py-2 text-sm font-bold text-bg opacity-50"
            >
              Enviar
            </button>
          </form>
          <p className="mt-2 text-xs text-muted">
            Receba lançamentos selecionados, histórias de criadores e novidades
            do mercado.
          </p>
        </div>
      </div>
    </section>
  );
}
