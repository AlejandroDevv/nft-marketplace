import { useState } from 'react'
import { CATEGORIES, type Nft } from '../types/nft'

interface Props {
  nfts: Nft[]
  categories: string[]
  networks: string[]
  minPrice: string | null
  maxPrice: string | null
  onToggle: (key: 'category' | 'network', value: string) => void
  onApplyPrice: (min: string | null, max: string | null) => void
}

function countBy(
  nfts: Nft[],
  field: 'category' | 'network',
  order?: readonly string[],
): [string, number][] {
  const counts = new Map<string, number>()
  nfts.forEach((n) => counts.set(n[field], (counts.get(n[field]) ?? 0) + 1))
  // com "order", mostra todas as opções na ordem do Figma, mesmo com contagem 0
  if (order) return order.map((name) => [name, counts.get(name) ?? 0])
  return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]))
}

function Group({
  legend,
  items,
  selected,
  onChange,
}: {
  legend: string
  items: [string, number][]
  selected: string[]
  onChange: (value: string) => void
}) {
  return (
    <fieldset className="mb-6">
      <legend className="mb-3 font-bold">{legend}</legend>
      <ul className="space-y-2">
        {items.map(([name, count]) => (
          <li key={name}>
            <label className="flex cursor-pointer items-center justify-between text-sm text-accent">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selected.includes(name)}
                  onChange={() => onChange(name)}
                  className="accent-accent[#d98c4a]"
                />
                {name}
              </span>
              <span>({count})</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}

// o slider trabalha em centésimos de ETH (inteiros); a comparação real
// dos preços é feita em BigInt, em lib/catalog.ts
const toCenti = (v: string) => Math.round(Number(v) * 100)
const fromCenti = (c: number) => (c / 100).toFixed(2)
const label = (c: number) => fromCenti(c).replace('.', ',')

function PriceFilter({
  bounds,
  minPrice,
  maxPrice,
  onApply,
}: {
  bounds: { min: number; max: number }
  minPrice: string | null
  maxPrice: string | null
  onApply: (min: string | null, max: string | null) => void
}) {
  const clamp = (x: number) => Math.min(Math.max(x, bounds.min), bounds.max)
  const [lo, setLo] = useState(() =>
    minPrice ? clamp(toCenti(minPrice)) : bounds.min,
  )
  const [hi, setHi] = useState(() =>
    maxPrice ? clamp(toCenti(maxPrice)) : bounds.max,
  )

  function apply() {
    onApply(
      lo > bounds.min ? fromCenti(lo) : null,
      hi < bounds.max ? fromCenti(hi) : null,
    )
  }

  return (
    <fieldset className="mb-6">
      <legend className="mb-3 font-bold">Faixa de preço</legend>

      <label htmlFor="price-min" className="text-xs text-muted">
        Preço mínimo
      </label>
      <input
        id="price-min"
        type="range"
        min={bounds.min}
        max={bounds.max}
        step={1}
        value={lo}
        aria-valuetext={`${label(lo)} ETH`}
        onChange={(e) => setLo(Math.min(Number(e.target.value), hi))}
        className="mb-2 w-full accent-accent[#d98c4a]"
      />

      <label htmlFor="price-max" className="text-xs text-muted">
        Preço máximo
      </label>
      <input
        id="price-max"
        type="range"
        min={bounds.min}
        max={bounds.max}
        step={1}
        value={hi}
        aria-valuetext={`${label(hi)} ETH`}
        onChange={(e) => setHi(Math.max(Number(e.target.value), lo))}
        className="w-full accent-accent[#d98c4a]"
      />

      <p className="mt-2 text-sm" aria-live="polite">
        Preço: {label(lo)} - {label(hi)} ETH
      </p>
      <button
        type="button"
        onClick={apply}
        className="mt-3 bg-accent px-4 py-1 text-sm font-bold text-bg"
      >
        Aplicar
      </button>
    </fieldset>
  )
}

export function FilterSidebar({
  nfts,
  categories,
  networks,
  minPrice,
  maxPrice,
  onToggle,
  onApplyPrice,
}: Props) {
  const prices = nfts.map((n) => toCenti(n.priceEth))
  const bounds =
    prices.length > 0
      ? { min: Math.min(...prices), max: Math.max(...prices) }
      : null

  return (
    <aside className="bg-surface p-5" aria-label="Filtros">
      <Group
        legend="Coleções"
        items={countBy(nfts, 'category', CATEGORIES)}
        selected={categories}
        onChange={(v) => onToggle('category', v)}
      />

      {bounds && (
        <PriceFilter
          // a key recria o componente quando os filtros mudam por fora
          // (limpar filtros, voltar no histórico), reiniciando os sliders
          key={`${minPrice}-${maxPrice}-${bounds.min}-${bounds.max}`}
          bounds={bounds}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onApply={onApplyPrice}
        />
      )}

      <Group
        legend="Rede"
        items={countBy(nfts, 'network')}
        selected={networks}
        onChange={(v) => onToggle('network', v)}
      />
    </aside>
  )
}