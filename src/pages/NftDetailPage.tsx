import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { NftNotFoundError, getNft } from '../services/nfts'
import { formatEth } from '../lib/format'
import { AddToCartButton } from '../components/AddToCartButton'
import type { Nft } from '../types/nft'

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'not-found' }
  | { status: 'ready'; nft: Nft }

function DetailSkeleton() {
  return (
    <div className="grid gap-8 md:grid-cols-2" aria-hidden="true">
      <div className="shimmer aspect-square" />
      <div>
        <div className="shimmer h-4 w-1/3" />
        <div className="shimmer mt-3 h-8 w-3/4" />
        <div className="shimmer mt-4 h-6 w-1/4" />
        <div className="shimmer mt-4 h-16 w-full" />
      </div>
    </div>
  )
}

export default function NftDetailPage() {
  const { id = '' } = useParams()
  // a key faz o React criar um componente novo a cada NFT,
  // então o estado volta ao inicial sem precisar de setState no efeito
  return <NftDetail key={id} id={id} />
}

function NftDetail({ id }: { id: string }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [state, setState] = useState<State>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    let cancelled = false

    getNft(id)
      .then((nft) => {
        if (!cancelled) setState({ status: 'ready', nft })
      })
      .catch((err) => {
        if (cancelled) return
        setState(
          err instanceof NftNotFoundError
            ? { status: 'not-found' }
            : { status: 'error' },
        )
      })

    // descarta a resposta se o usuário sair da página antes de ela chegar
    return () => {
      cancelled = true
    }
  }, [id, attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((a) => a + 1)
  }

  function goBack() {
    if (location.state?.fromCatalog) navigate(-1)
    else navigate('/')
  }

  return (
    <main className="mx-auto max-w-6xl p-6">
      <button onClick={goBack} className="mb-6 text-sm text-accent">
        ← Voltar ao catálogo
      </button>

      {state.status === 'loading' && <DetailSkeleton />}

      {state.status === 'error' && (
        <div role="alert">
          <p>Não foi possível carregar este NFT.</p>
          <button
            onClick={retry}
            className="mt-3 bg-accent px-4 py-2 font-bold text-bg"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {state.status === 'not-found' && (
        <div role="status">
          <h1 className="text-xl font-bold">NFT não encontrado</h1>
          <p className="mt-2 text-sm text-muted">
            Este NFT não existe ou foi removido.
          </p>
          <Link
            to="/"
            className="mt-4 inline-block bg-accent px-4 py-2 font-bold text-bg"
          >
            Ver o catálogo
          </Link>
        </div>
      )}

      {state.status === 'ready' && (
        <div className="grid gap-8 md:grid-cols-2">
          <img
            src={state.nft.image}
            alt={state.nft.name}
            className="aspect-square w-full object-cover"
          />

          <div>
            <p className="text-sm text-muted">
              {state.nft.category} · {state.nft.network}
            </p>
            <h1 className="mt-2 text-2xl font-bold">{state.nft.name}</h1>

            <p className="mt-4 text-xl font-bold text-accent">
              {formatEth(state.nft.priceEth)}
              {state.nft.originalPriceEth && (
                <span className="ml-2 text-base font-normal text-muted line-through">
                  {formatEth(state.nft.originalPriceEth)}
                </span>
              )}
            </p>

            <p className="mt-4 text-sm">{state.nft.description}</p>

            {state.nft.available === 0 ? (
              <p role="status" className="mt-6 font-bold">
                Esgotado
              </p>
            ) : (
              <div className="mt-6">
                <p className="text-sm text-muted">
                  Disponível: {state.nft.available}
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <button
                    aria-label="Diminuir quantidade"
                    onClick={() => setQuantity((q) => q - 1)}
                    disabled={quantity <= 1}
                    className="h-9 w-9 bg-surface disabled:opacity-40"
                  >
                    −
                  </button>
                  <output aria-live="polite" className="min-w-8 text-center">
                    {quantity}
                  </output>
                  <button
                    aria-label="Aumentar quantidade"
                    onClick={() => setQuantity((q) => q + 1)}
                    disabled={quantity >= state.nft.available}
                    className="h-9 w-9 bg-surface disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
                {quantity >= state.nft.available && (
                  <p className="mt-2 text-xs text-muted">
                    Limite de quantidade atingido.
                  </p>
                )}
                <AddToCartButton nft={state.nft} quantity={quantity} />
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}