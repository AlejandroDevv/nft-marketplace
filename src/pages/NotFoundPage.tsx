import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-xl font-bold">Página não encontrada</h1>
      <p className="mt-2 text-sm text-muted">
        O endereço que você abriu não existe.
      </p>
      <Link
        to="/"
        className="mt-4 inline-block bg-accent px-4 py-2 font-bold text-bg"
      >
        Ir para o catálogo
      </Link>
    </main>
  )
}