import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { NftNotFoundError, getNftDetail, type NftDetailData } from '../services/nfts'
import { NftGallery } from '../components/NftGallery'
import { NftPurchasePanel } from '../components/NftPurchasePanel'
import { NftTabs } from '../components/NftTabs'
import { NftCard } from '../components/NftCard'

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'not-found' }
  | { status: 'ready'; data: NftDetailData }

function DetailSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[572px_1fr]" aria-hidden="true">
      <div className="shimmer aspect-square w-full" />
      <div>
        <div className="shimmer h-8 w-3/4" />
        <div className="shimmer mt-3 h-6 w-1/3" />
        <div className="shimmer mt-6 h-4 w-1/4" />
        <div className="shimmer mt-3 h-16 w-full" />
        <div className="shimmer mt-6 h-10 w-1/2" />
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

  useEffect(() => {
    let cancelled = false

    getNftDetail(id)
      .then((data) => {
        if (!cancelled) setState({ status: 'ready', data })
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

  function goToMarket() {
    if (location.state?.fromCatalog) navigate(-1)
    else navigate('/')
  }

  return (
    <main className="mx-auto max-w-6xl p-6">
      <nav aria-label="Você está em" className="mb-4 text-sm font-bold">
        <ol className="flex gap-2">
          <li>
            <Link to="/" className="hover:text-nav">
              Início
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <button onClick={goToMarket} className="font-bold hover:text-nav">
              Mercado
            </button>
          </li>
        </ol>
      </nav>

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
        <>
          <div className="grid gap-8 lg:grid-cols-[572px_1fr]">
            <NftGallery nft={state.data.nft} />
            <NftPurchasePanel nft={state.data.nft} />
          </div>

          <NftTabs nft={state.data.nft} />

          {state.data.related.length > 0 && (
            <section className="mt-16" aria-labelledby="related-title">
              <h2
                id="related-title"
                className="border-b border-accent/30 pb-2 font-bold text-nav"
              >
                Mais desta coleção
              </h2>
              <ul className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
                {state.data.related.map((n) => (
                  <li key={n.id}>
                    <NftCard nft={n} fromCatalog={false} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </main>
  )
}