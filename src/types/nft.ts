export const CATEGORIES = [
  'Arte digital',
  'Fotografia',
  'Música',
  'Arte 3D',
  'Colecionáveis',
  'Generativa',
  'Jogos',
  'Assinaturas',
  'Utilidade',
] as const

export type Category = (typeof CATEGORIES)[number]

export type Network = 'Ethereum' | 'Polygon' | 'Solana'

export interface Nft {
  id: string
  name: string
  category: Category
  network: Network
  priceEth: string // string decimal, como o enunciado pede
  originalPriceEth?: string // preço antigo, quando houver desconto
  image: string
  available: number
  description: string
  listedAt: string // ISO date, usado na ordenação e em "Novos lançamentos"
  trending: boolean // usado na aba "Em alta"
}