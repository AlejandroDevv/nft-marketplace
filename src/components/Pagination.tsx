interface Props {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null

  const base = 'h-9 min-w-9 px-2 text-sm bg-surface'

  return (
    <nav aria-label="Paginação" className="mt-8 flex justify-end gap-2">
      <button
        className={base}
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Página anterior"
      >
        ‹
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          aria-label={`Página ${n}`}
          aria-current={n === page ? 'page' : undefined}
          className={`${base} ${n === page ? 'bg-accent font-bold text-bg' : ''}`}
        >
          {n}
        </button>
      ))}

      <button
        className={base}
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Próxima página"
      >
        ›
      </button>
    </nav>
  )
}