interface Props {
  onExplore: (params: Record<string, string>) => void
}

interface Banner {
  image: string
  alt: string
  title: string
  text: string
  params: Record<string, string>
}

const BANNERS : Banner[] = [
  {
    image: '/images/nft-1.png',
    alt: 'Macaco de óculos escuros e jaqueta verde',
    title: 'Lançamentos gênesis de edição limitada',
    text: 'Colecione edições escassas diretamente dos criadores antes da revelação pública.',
    params: { sort: 'recent' },
  },
  {
    image: '/images/nft-3.png',
    alt: 'Gorila de blazer bege e gola alta verde',
    title: 'Arte digital selecionada e muito mais',
    text: 'Explore novos artistas, coleções verificadas e obras digitais que definem a cultura.',
    params: { category: 'Arte digital' },
  },
]

export function Banners({ onExplore }: Props) {
  return (
    <section
      aria-label="Destaques"
      className="mt-16 grid gap-6 lg:grid-cols-2"
    >
      {BANNERS.map((b) => (
        <article
          key={b.title}
          className="grid grid-cols-[120px_1fr] items-center gap-4 bg-surface sm:grid-cols-[200px_1fr]"
        >
          <img
            src={b.image}
            alt={b.alt}
            loading="lazy"
            className="aspect-square h-full w-full object-cover"
          />
          <div className="p-4 text-right">
            <h2 className="font-bold">{b.title}</h2>
            <p className="mt-2 text-sm text-muted">{b.text}</p>
            <button
              onClick={() => onExplore(b.params)}
              className="mt-4 bg-accent px-4 py-2 text-sm font-bold text-bg"
            >
              Explorar <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      ))}
    </section>
  )
}