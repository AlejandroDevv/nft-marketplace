import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatEth } from '../lib/format'
import { CURRENT_EDITION, EDITIONS, getExtras } from '../lib/nftDetails'
import type { Nft } from '../types/nft'

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

function Star({ dim = false }: { dim?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={dim ? 'opacity-50' : ''}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

// ícones do conjunto Feather (licença MIT)
const SHARE: { label: string; icon: ReactNode }[] = [
  {
    label: 'LinkedIn',
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: 'E-mail',
    icon: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
  },
  {
    label: 'Twitter',
    icon: (
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    ),
  },
]

export function NftPurchasePanel({ nft }: { nft: Nft }) {
  const navigate = useNavigate()
  const { add } = useCart()
  const [quantity, setQuantity] = useState(1)
  const extras = getExtras(nft)
  const soldOut = nft.available === 0

  function buy() {
    add(nft.id, quantity, nft.available)
    navigate('/carrinho')
  }

  return (
    <div>
      <h1 className="text-[28px] font-bold leading-tight">{nft.name}</h1>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-accent/30 pb-3">
        <p className="text-xl font-bold text-nav">
          {formatEth(nft.priceEth)}
          {nft.originalPriceEth && (
            <span className="ml-2 text-sm font-normal text-muted line-through">
              {formatEth(nft.originalPriceEth)}
            </span>
          )}
        </p>
        <p className="flex items-center gap-2 text-sm">
          <span
            role="img"
            aria-label="Nota 4,5 de 5"
            className="flex gap-0.5 text-nav"
          >
            <Star />
            <Star />
            <Star />
            <Star />
            <Star dim />
          </span>
          {extras.reviews} avaliações de colecionadores
        </p>
      </div>

      <h2 className="mt-4 text-sm font-bold">Sobre este NFT:</h2>
      <p className="mt-2 text-sm text-muted">{extras.about}</p>

      <h2 className="mt-4 text-sm font-bold">Edição:</h2>
      <ul className="mt-2 flex flex-wrap gap-2 text-xs">
        {EDITIONS.map((e) => (
          <li
            key={e}
            aria-current={e === CURRENT_EDITION ? 'true' : undefined}
            className={`rounded-full border px-3 py-1 ${
              e === CURRENT_EDITION
                ? 'border-nav text-nav'
                : 'border-accent/30 text-muted'
            }`}
          >
            {e}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        {soldOut ? (
          <p role="status" className="font-bold">
            Esgotado
          </p>
        ) : (
          <div>
            <div className="flex items-center gap-3">
              <button
                aria-label="Diminuir quantidade"
                onClick={() => setQuantity((q) => q - 1)}
                disabled={quantity <= 1}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xl font-bold text-bg disabled:opacity-40"
              >
                −
              </button>
              <output aria-live="polite" className="min-w-6 text-center">
                {quantity}
              </output>
              <button
                aria-label="Aumentar quantidade"
                onClick={() => setQuantity((q) => q + 1)}
                disabled={quantity >= nft.available}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xl font-bold text-bg disabled:opacity-40"
              >
                +
              </button>
            </div>
            <p className="mt-1 text-xs text-muted">
              Disponível: {nft.available}
              {quantity >= nft.available && ' · Limite de quantidade atingido.'}
            </p>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={buy}
            disabled={soldOut}
            className="rounded bg-accent px-8 py-3 text-xs font-bold uppercase text-bg disabled:opacity-40"
          >
            Comprar
          </button>
          <button
            disabled
            title="Favoritos exigem login (fora do escopo desta entrega)"
            className="flex items-center gap-2 rounded border border-nav px-4 py-3 text-xs font-bold text-nav opacity-50"
          >
            <Icon>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </Icon>
            Favoritar
          </button>
        </div>
      </div>

      <ul className="mt-6 space-y-3 text-sm text-muted">
        <li>ID do token: {extras.tokenId}</li>
        <li>Coleção: {nft.category}</li>
        <li>
          Atributos: {nft.category}, {nft.network}, {extras.rarity}
        </li>
      </ul>

      <div className="mt-3 flex items-center gap-2 text-sm font-bold">
        Compartilhar este NFT:
        <ul className="flex gap-2">
          {SHARE.map((s) => (
            <li key={s.label}>
              <span
                role="img"
                aria-label={`${s.label} (indisponível)`}
                title="Compartilhamento fora do escopo desta entrega"
                className="block cursor-not-allowed opacity-60"
              >
                <Icon>{s.icon}</Icon>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}