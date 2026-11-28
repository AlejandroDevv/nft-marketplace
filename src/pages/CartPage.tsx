import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getNfts } from '../services/nfts'
import { formatWei, toWei } from '../lib/eth'
import type { Nft } from '../types/nft'

// taxa de rede simulada, fixa por pedido
const NETWORK_FEE = '0.0025'

export default function CartPage() {
  const { items, setQuantity, remove } = useCart()
  const [nfts, setNfts] = useState<Nft[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const [attempt, setAttempt] = useState(0)

useEffect(() => {
  let cancelled = false
  getNfts()
    .then((data) => {
      if (cancelled) return
      setNfts(data)
      setError(false)
      setLoading(false)
    })
    .catch(() => {
      if (cancelled) return
      setError(true)
      setLoading(false)
    })
  return () => {
    cancelled = true
  }
}, [attempt])

function retry() {
  setLoading(true)
  setError(false)
  setAttempt((a) => a + 1)
}

  const lines = items.flatMap((item) => {
    const nft = nfts.find((n) => n.id === item.nftId)
    if (!nft) return []
    return [{ nft, quantity: Math.min(item.quantity, nft.available) }]
  })

  const subtotal = lines.reduce(
    (sum, l) => sum + toWei(l.nft.priceEth) * BigInt(l.quantity),
    0n,
  )
  const fee = subtotal > 0n ? toWei(NETWORK_FEE) : 0n
  const total = subtotal + fee

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-xl font-bold">Carrinho</h1>

      {error ? (
        <div role="alert">
          <p>Não foi possível carregar o carrinho.</p>
          <button
            onClick={retry}
            className="mt-3 bg-accent px-4 py-2 font-bold text-bg"
          >
            Tentar novamente
          </button>
        </div>
      ) : loading ? (
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]" aria-hidden="true">
          <div className="space-y-4">
            <div className="shimmer h-24" />
            <div className="shimmer h-24" />
          </div>
          <div className="shimmer h-48" />
        </div>
      ) : lines.length === 0 ? (
        <div role="status">
          <p>Seu carrinho está vazio.</p>
          <Link
            to="/"
            className="mt-3 inline-block bg-accent px-4 py-2 font-bold text-bg"
          >
            Explorar NFTs
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <ul className="space-y-4">
            {lines.map(({ nft, quantity }) => (
              <li key={nft.id} className="flex gap-4 bg-surface p-3">
                <img
                  src={nft.image}
                  alt={nft.name}
                  className="h-24 w-24 object-cover"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link to={`/nft/${nft.id}`} className="text-sm underline">
                      {nft.name}
                    </Link>
                    <p className="text-sm font-bold text-accent">
                      {formatWei(toWei(nft.priceEth))}
                    </p>
                  </div>

                  {quantity === 0 ? (
                    <p role="status" className="text-sm font-bold">
                      Esgotado
                    </p>
                  ) : (
                    <div className="flex items-center gap-3">
                      <button
                        aria-label={`Diminuir quantidade de ${nft.name}`}
                        onClick={() =>
                          setQuantity(nft.id, quantity - 1, nft.available)
                        }
                        disabled={quantity <= 1}
                        className="h-8 w-8 bg-bg disabled:opacity-40"
                      >
                        −
                      </button>
                      <output aria-live="polite" className="min-w-6 text-center">
                        {quantity}
                      </output>
                      <button
                        aria-label={`Aumentar quantidade de ${nft.name}`}
                        onClick={() =>
                          setQuantity(nft.id, quantity + 1, nft.available)
                        }
                        disabled={quantity >= nft.available}
                        className="h-8 w-8 bg-bg disabled:opacity-40"
                      >
                        +
                      </button>
                      {quantity >= nft.available && (
                        <span className="text-xs text-muted">
                          Limite disponível
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => remove(nft.id)}
                  aria-label={`Remover ${nft.name} do carrinho`}
                  className="self-start text-sm text-accent underline"
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>

          <aside aria-label="Resumo do pedido" className="h-fit bg-surface p-5">
            <h2 className="mb-4 font-bold">Resumo</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{formatWei(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Taxa de rede</dt>
                <dd>{formatWei(fee)}</dd>
              </div>
              <div className="flex justify-between border-t border-bg pt-2 font-bold text-accent">
                <dt>Total</dt>
                <dd>{formatWei(total)}</dd>
              </div>
            </dl>
            <button
              disabled
              className="mt-5 w-full bg-accent px-4 py-3 font-bold text-bg opacity-50"
            >
              Finalizar compra (fora do escopo)
            </button>
          </aside>
        </div>
      )}
    </main>
  )
}