import type { Nft } from '../types/nft'

function formatEth(value: string) {
  return `${value.replace('.', ',')} ETH`
}

export function NftCard({ nft }: { nft: Nft }) {
  const soldOut = nft.available === 0

  return (
    <article className="bg-surface p-3">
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
    </article>
  )
}