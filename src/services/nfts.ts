import axios from 'axios'
import type { Nft } from '../types/nft'

const api = axios.create({ baseURL: '/' })

export async function getNfts(): Promise<Nft[]> {
  const { data } = await api.get<Nft[]>('/data/nfts.json')
  return data
}