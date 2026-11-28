function scrollToCatalog() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document
    .getElementById('catalogo')
    ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mb-16 grid items-center gap-8 md:grid-cols-2"
    >
      <div className="order-2 md:order-1 md:pl-6">
        <p className="text-xs tracking-widest">Bem-vindo à Kurio</p>
        <h1
          id="hero-title"
          className="mt-4 text-3xl font-bold uppercase leading-tight md:text-[43px] md:leading-17.5"
        >
          Seja dono do futuro da arte digital
        </h1>
        <p className="mt-4 max-w-md text-sm text-muted">
          Descubra NFTs selecionados de criadores emergentes e consagrados.
          Colecione arte digital rara, apoie artistas e tenha uma parte da
          cultura da internet.
        </p>
        <button
          onClick={scrollToCatalog}
          className="mt-6 bg-accent px-6 py-3 text-sm font-bold uppercase text-bg"
        >
          Explorar
        </button>
      </div>

      <img
        src="/images/nft-1.png"
        alt="Macaco de óculos escuros e jaqueta verde"
        fetchPriority="high"
        className="order-1 aspect-square w-full object-cover md:order-2"
      />
    </section>
  )
}