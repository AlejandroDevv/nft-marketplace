import { Link } from 'react-router-dom'
import type { Nft } from '../types/nft'
import { formatEth } from '../lib/format'

export function NftCard({
  nft,
  fromCatalog = true,
}: {
  nft: Nft
  fromCatalog?: boolean
}) {
  const soldOut = nft.available === 0

  return (
    <article className="bg-surface">
      <Link
        to={`/nft/${nft.id}`}
        state={{ fromCatalog }}
        className="block p-3"
      >
        <div className="relative aspect-square overflow-hidden">
          <img
            src={nft.image}
            alt={nft.name}
            className="h-full w-full object-cover"
          />
          {soldOut && (
            <span className="absolute left-2 top-2 bg-bg px-2 py-1 text-xs font-bold text-accent">
              Esgotado
            </span>
          )}
        </div>
        <h3 className="mt-3 text-sm">{nft.name}</h3>
        <p className="mt-1 text-sm font-bold text-accent">
          {formatEth(nft.priceEth)}
          {nft.originalPriceEth && (
            <span className="ml-2 font-normal text-muted line-through">
              {formatEth(nft.originalPriceEth)}
            </span>
          )}
        </p>
      </Link>
    </article>
  )
}