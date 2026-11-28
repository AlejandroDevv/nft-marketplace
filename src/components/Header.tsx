import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export function Header() {
  const { count } = useCart()

  return (
    <header className="border-b border-surface">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-6xl items-center justify-between p-6"
      >
        <Link to="/" className="font-bold tracking-widest">
          KURIO
        </Link>
        <Link
          to="/carrinho"
          aria-label={`Carrinho, ${count} ${count === 1 ? 'item' : 'itens'}`}
          className="text-sm"
        >
          Carrinho{' '}
          <span className="bg-accent px-2 py-0.5 text-xs font-bold text-bg">
            {count}
          </span>
        </Link>
      </nav>
    </header>
  )
}