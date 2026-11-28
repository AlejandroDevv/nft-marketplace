interface Post {
  image: string
  date: string
  isoDate: string
  readTime: string
  title: string
  summary: string
}

const POSTS: Post[] = [
  {
    image: '/images/nft-3.png',
    date: '12 de setembro',
    isoDate: '2026-09-12',
    readTime: 'Leitura de 6 min',
    title: 'Como funciona a propriedade de NFTs',
    summary: 'Aprenda a colecionar, negociar e verificar ativos digitais.',
  },
  {
    image: '/images/nft-1.png',
    date: '13 de setembro',
    isoDate: '2026-09-13',
    readTime: 'Leitura de 2 min',
    title: '10 artistas digitais para acompanhar',
    summary: 'Conheça criadores que moldam a cultura digital.',
  },
  {
    image: '/images/nft-2.png',
    date: '15 de setembro',
    isoDate: '2026-09-15',
    readTime: 'Leitura de 3 min',
    title: 'Raridade, atributos e procedência',
    summary: 'Entenda raridade, procedência, direitos autorais e utilidade.',
  },
  {
    image: '/images/nft-4.png',
    date: '15 de setembro',
    isoDate: '2026-09-15',
    readTime: 'Leitura de 2 min',
    title: 'Como proteger sua carteira',
    summary: 'Proteja sua carteira, seus ativos e sua identidade.',
  },
]

export function Journal() {
  return (
    <section aria-labelledby="journal-title" className="mt-20">
      <h2 id="journal-title" className="text-center text-2xl font-bold">
        Diário da Cunhagem
      </h2>
      <p className="mt-2 text-center text-sm text-muted">
        Histórias, guias e insights para colecionadores sobre o universo da
        propriedade digital.
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {POSTS.map((p) => (
          <li key={p.title}>
            <article className="h-full bg-surface">
              <img
                src={p.image}
                alt=""
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
              />
              <div className="p-4">
                <p className="text-xs text-muted">
                  <time dateTime={p.isoDate}>{p.date}</time> | {p.readTime}
                </p>
                <h3 className="mt-2 font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.summary}</p>
                <span
                  aria-disabled="true"
                  title="Artigo fora do escopo desta entrega"
                  className="mt-3 inline-block cursor-not-allowed text-xs text-accent opacity-60"
                >
                  Ler mais <span aria-hidden="true">→</span>
                </span>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}