import { getExtras } from '../lib/nftDetails'
import type { Nft } from '../types/nft'

export function NftTabs({ nft }: { nft: Nft }) {
  const x = getExtras(nft)

  return (
    <section className="mt-16">
      <div
        role="tablist"
        aria-label="Informações do NFT"
        className="flex gap-6 border-b border-accent/30"
      >
        <button
          role="tab"
          id="tab-details"
          aria-selected="true"
          aria-controls="panel-details"
          className="-mb-px border-b-2 border-nav pb-2 font-bold text-nav"
        >
          Detalhes do NFT
        </button>
        <button
          role="tab"
          id="tab-reviews"
          aria-selected="false"
          disabled
          title="Avaliações fora do escopo desta entrega"
          className="pb-2 text-muted opacity-60"
        >
          Avaliações de colecionadores ({x.reviews})
        </button>
      </div>

      <div
        role="tabpanel"
        id="panel-details"
        aria-labelledby="tab-details"
        className="mt-4 space-y-4 text-sm text-muted"
      >
        {x.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div>
          <h3 className="font-bold text-text">Rede:</h3>
          <p>{x.network}</p>
        </div>
        <div>
          <h3 className="font-bold text-text">Direitos autorais:</h3>
          <p>{x.royalties}</p>
        </div>
        <div>
          <h3 className="font-bold text-text">Contrato:</h3>
          <p>{x.contract}</p>
        </div>
      </div>
    </section>
  )
}