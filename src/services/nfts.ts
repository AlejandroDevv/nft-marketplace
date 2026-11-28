import axios from 'axios'
import type { Nft } from '../types/nft'

const api = axios.create({ baseURL: '/' })

export class NftNotFoundError extends Error {}

export async function getNfts(): Promise<Nft[]> {
  const { data } = await api.get<Nft[]>('/data/nfts.json')
  return data
}

export async function getNft(id: string): Promise<Nft> {
  const nfts = await getNfts()
  const nft = nfts.find((n) => n.id === id)
  if (!nft) throw new NftNotFoundError()
  return nft
}