import type { Nft } from '../types/nft'
import { toWei } from './eth'

export const SORT_OPTIONS = [
  { value: 'recent', label: 'Listados recentemente' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'name', label: 'Nome (A-Z)' },
] as const

export type SortKey = (typeof SORT_OPTIONS)[number]['value']

export interface Filters {
  q: string
  categories: string[]
  networks: string[]
  minPrice: string | null
  maxPrice: string | null
  sort: SortKey
}

export function parseSort(value: string | null): SortKey {
  const found = SORT_OPTIONS.find((o) => o.value === value)
  return found ? found.value : 'recent'
}

// aceita só decimais como "1" ou "1.25"; qualquer outra coisa na URL é ignorada
export function parsePrice(value: string | null): string | null {
  return value && /^\d+(\.\d{1,2})?$/.test(value) ? value : null
}

export function applyFilters(nfts: Nft[], f: Filters): Nft[] {
  const q = f.q.trim().toLowerCase()
  const min = f.minPrice ? toWei(f.minPrice) : null
  const max = f.maxPrice ? toWei(f.maxPrice) : null

  const result = nfts.filter((n) => {
    const price = toWei(n.priceEth)
    return (
      (!q || n.name.toLowerCase().includes(q)) &&
      (f.categories.length === 0 || f.categories.includes(n.category)) &&
      (f.networks.length === 0 || f.networks.includes(n.network)) &&
      (min === null || price >= min) &&
      (max === null || price <= max)
    )
  })

  return result.sort((a, b) => {
    switch (f.sort) {
      case 'price-asc':
        return Number(a.priceEth) - Number(b.priceEth)
      case 'price-desc':
        return Number(b.priceEth) - Number(a.priceEth)
      case 'name':
        return a.name.localeCompare(b.name)
      default:
        return b.listedAt.localeCompare(a.listedAt)
    }
  })
}

export const PAGE_SIZE = 9

export function parsePage(value: string | null): number {
  const n = Number.parseInt(value ?? '', 10)
  return Number.isInteger(n) && n >= 1 ? n : 1
}

export function paginate<T>(items: T[], page: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const start = (current - 1) * PAGE_SIZE
  return {
    items: items.slice(start, start + PAGE_SIZE),
    page: current,
    totalPages,
  }
}