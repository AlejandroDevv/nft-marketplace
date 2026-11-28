import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import type { Nft } from '../types/nft'

export function AddToCartButton({
  nft,
  quantity,
}: {
  nft: Nft
  quantity: number
}) {
  const { items, add } = useCart()
  const [message, setMessage] = useState('')
  const inCart = items.find((i) => i.nftId === nft.id)?.quantity ?? 0
  const maxed = inCart >= nft.available

  function handleAdd() {
    add(nft.id, quantity, nft.available)
    setMessage(
      inCart + quantity > nft.available
        ? 'Adicionado até o limite disponível.'
        : 'Adicionado ao carrinho.',
    )
  }

  return (
    <div className="mt-6">
      <button
        onClick={handleAdd}
        disabled={maxed}
        className="bg-accent px-6 py-3 font-bold text-bg disabled:opacity-40"
      >
        Adicionar ao carrinho
      </button>
      {maxed && (
        <p className="mt-2 text-xs text-muted">
          Você já tem a quantidade máxima disponível no carrinho.
        </p>
      )}
      <p role="status" className="mt-2 text-sm">
        {message}
        {message && (
          <>
            {' '}
            <Link to="/carrinho" className="text-accent underline">
              Ver carrinho
            </Link>
          </>
        )}
      </p>
    </div>
  )
}