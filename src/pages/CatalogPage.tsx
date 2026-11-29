import { useEffect, useMemo, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { getNfts } from '../services/nfts'
import type { Nft } from '../types/nft'
import { NftCard } from '../components/NftCard'
import { NftCardSkeleton } from '../components/NftCardSkeleton'
import { FilterSidebar } from '../components/FilterSideBar'
import { Pagination } from '../components/Pagination'
import { Banners } from '../components/Banners'
import { Hero } from '../components/Hero'
import { Journal } from '../components/Journal'
import {
  SORT_OPTIONS,
  applyFilters,
  paginate,
  parsePage,
  parsePrice,
  parseSort,
} from '../lib/catalog'

export default function CatalogPage() {
  const [nfts, setNfts] = useState<Nft[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [params, setParams] = useSearchParams()
  const location = useLocation()
const focusSearch = Boolean(location.state?.focusSearch)

useEffect(() => {
  if (!focusSearch) return
  const input = document.getElementById('search')
  input?.scrollIntoView({ block: 'center' })
  input?.focus()
}, [focusSearch, location.key])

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

  const filters = {
    q: params.get('q') ?? '',
    categories: params.getAll('category'),
    networks: params.getAll('network'),
    minPrice: parsePrice(params.get('minPrice')),
    maxPrice: parsePrice(params.get('maxPrice')),
    sort: parseSort(params.get('sort')),
  }

  const filtered = useMemo(
    () => applyFilters(nfts, filters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [nfts, params],
  )

  const { items: visible, page, totalPages } = paginate(
    filtered,
    parsePage(params.get('page')),
  )

  function setValue(key: string, value: string, replace = false) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    next.delete('page') // mudou o filtro: volta para a primeira página
    setParams(next, { replace })
  }

  function toggle(key: 'category' | 'network', value: string) {
    const next = new URLSearchParams(params)
    const current = next.getAll(key)
    next.delete(key)
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    updated.forEach((v) => next.append(key, v))
    next.delete('page')
    setParams(next)
  }

  function applyPrice(min: string | null, max: string | null) {
    const next = new URLSearchParams(params)
    if (min) next.set('minPrice', min)
    else next.delete('minPrice')
    if (max) next.set('maxPrice', max)
    else next.delete('maxPrice')
    next.delete('page')
    setParams(next)
  }

  function goToPage(n: number) {
    const next = new URLSearchParams(params)
    if (n > 1) next.set('page', String(n))
    else next.delete('page')
    setParams(next)
    window.scrollTo({ top: 0 })
  }
  function explore(values: Record<string, string>) {
  setParams(new URLSearchParams(values))
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document
    .getElementById('catalogo')
    ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}

  function clearFilters() {
    setParams({})
  }

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Hero />
      <div id="catalogo" className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <FilterSidebar
          nfts={nfts}
          categories={filters.categories}
          networks={filters.networks}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onToggle={toggle}
          onApplyPrice={applyPrice}
        />

        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <label htmlFor="search" className="sr-only">
                Buscar NFT
              </label>
              <input
                id="search"
                type="search"
                placeholder="Buscar NFT..."
                value={filters.q}
                onChange={(e) => setValue('q', e.target.value, true)}
                className="bg-surface px-3 py-2 text-sm"
              />
            </div>

            <div className="text-sm">
              <label htmlFor="sort" className="mr-2">
                Ordenar por:
              </label>
              <select
                id="sort"
                value={filters.sort}
                onChange={(e) => setValue('sort', e.target.value)}
                className="bg-surface px-2 py-2"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error ? (
            <div role="alert">
              <p>Não foi possível carregar os NFTs.</p>
              <button
                onClick={retry}
                className="mt-3 bg-accent px-4 py-2 font-bold text-bg"
              >
                Tentar novamente
              </button>
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <NftCardSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div role="status">
              <p>Nenhum NFT encontrado com esses filtros.</p>
              <button
                onClick={clearFilters}
                className="mt-3 bg-accent px-4 py-2 font-bold text-bg"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((nft) => (
                  <NftCard key={nft.id} nft={nft} />
                ))}
              </div>
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={goToPage}
              />
            </>
          )}
        </section>
      </div>
      <Banners onExplore={explore} />
      <Journal />
    </main>
  )
}