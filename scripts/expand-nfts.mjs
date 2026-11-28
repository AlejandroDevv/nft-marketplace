import { readFileSync, writeFileSync } from 'node:fs'

const file = 'public/data/nfts.json'
const CATEGORIES = [
  'Arte digital', 'Fotografia', 'Música', 'Arte 3D', 'Colecionáveis',
  'Generativa', 'Jogos', 'Assinaturas', 'Utilidade',
]

const base = JSON.parse(readFileSync(file, 'utf8')).slice(0, 9)
const result = [...base]

for (let i = 10; i <= 30; i++) {
  const src = base[(i - 1) % 9]
  const baseName = src.name.replace(/\s*#\d+$/, '')
  const price = Math.max(0.05, Number(src.priceEth) + ((i % 5) - 2) * 0.1)
  const day = String(1 + (i % 27)).padStart(2, '0')

  result.push({
    ...src,
    id: String(i),
    name: `${baseName} #${100 + i * 7}`,
    category: CATEGORIES[i % 9],
    priceEth: price.toFixed(2),
    originalPriceEth: undefined,
    available: i % 6 === 0 ? 0 : (i % 7) + 1,
    listedAt: `2026-11-${day}T10:00:00Z`,
    trending: i % 3 === 0,
  })
}

writeFileSync(file, JSON.stringify(result, null, 2))
console.log(`Gerados ${result.length} NFTs`)