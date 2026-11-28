import type { Nft } from '../types/nft'

interface Props {
  nfts: Nft[]
  categories: string[]
  networks: string[]
  onToggle: (key: 'category' | 'network', value: string) => void
}

function countBy(nfts: Nft[], field: 'category' | 'network') {
  const counts = new Map<string, number>()
  nfts.forEach((n) => counts.set(n[field], (counts.get(n[field]) ?? 0) + 1))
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

export function FilterSidebar({ nfts, categories, networks, onToggle }: Props) {
  return (
    <aside className="bg-surface p-5" aria-label="Filtros">
      <Group
        legend="Categorias"
        items={countBy(nfts, 'category')}
        selected={categories}
        onChange={(v) => onToggle('category', v)}
      />
      <Group
        legend="Rede"
        items={countBy(nfts, 'network')}
        selected={networks}
        onChange={(v) => onToggle('network', v)}
      />
    </aside>
  )
}