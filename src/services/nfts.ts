import axios from 'axios'
import type { Nft } from '../types/nft'

const api = axios.create({ baseURL: '/' })

export class NftNotFoundError extends Error {}

export async function getNfts(): Promise<Nft[]> {
  const { data } = await api.get<Nft[]>('/data/nfts.json')
  return data
}

export interface NftDetailData {
  nft: Nft
  related: Nft[]
}

export async function getNftDetail(id: string, limit = 5): Promise<NftDetailData> {
  const nfts = await getNfts()
  const nft = nfts.find((n) => n.id === id)
  if (!nft) throw new NftNotFoundError()

  const related = nfts
    .filter((n) => n.id !== id && n.category === nft.category)
    .slice(0, limit)

  return { nft, related }
}