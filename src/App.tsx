import { useEffect, useState } from 'react'
import { getNfts } from './services/nfts'
import type { Nft } from './types/nft'
import { NftCard } from './components/NftCard'
import { NftCardSkeleton } from './components/NftCardSkeleton'

export default function App() {
  const [nfts, setNfts] = useState<Nft[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  function load() {
    setLoading(true)
    setError(false)
    getNfts()
      .then(setNfts)
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-xl font-bold">Todos os NFTs</h1>

      {error ? (
        <div role="alert">
          <p>Não foi possível carregar os NFTs.</p>
          <button
            onClick={load}
            className="mt-3 bg-accent px-4 py-2 font-bold text-bg"
          >
            Tentar novamente
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <NftCardSkeleton key={i} />)
            : nfts.map((nft) => <NftCard key={nft.id} nft={nft} />)}
        </div>
      )}
    </main>
  )
}