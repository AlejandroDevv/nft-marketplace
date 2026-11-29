import type { Nft } from '../types/nft'

export const EDITIONS = ['1/1', '1/10', '1/50', 'ABERTA'] as const
export const CURRENT_EDITION = '1/50'

export interface NftExtras {
  tokenId: string
  reviews: number
  rarity: 'Único' | 'Raro' | 'Comum'
  about: string
  description: string[]
  network: string
  royalties: string
  contract: string
}

// Dados que o layout mostra e o JSON não tem. São simulados, mas determinísticos:
// o mesmo NFT sempre gera o mesmo resultado.
export function getExtras(nft: Nft): NftExtras {
  const number = nft.name.match(/#(\d+)/)?.[1] ?? nft.id
  const rarity = nft.available <= 1 ? 'Único' : nft.available <= 3 ? 'Raro' : 'Comum'

  return {
    tokenId: `#${number.padStart(4, '0')}`,
    reviews: 12 + ((Number(nft.id) * 7) % 30),
    rarity,
    about: `Um colecionável digital finalizado à mão da coleção ${nft.category}, verificado na ${nft.network}, com arte desbloqueável e acesso para colecionadores.`,
    description: [
      `${nft.name} é uma obra digital ${CURRENT_EDITION} finalizada à mão da coleção ${nft.category}. Cada atributo fica armazenado nos metadados do token e verificado na ${nft.network}. A obra explora identidade, movimento e luz em um mundo digital sem fronteiras.`,
      'A propriedade inclui a arte em alta resolução, lançamentos exclusivos para colecionadores e um registro permanente de procedência registrada na rede. O criador recebe 5% de direitos autorais nas vendas secundárias, apoiando novos trabalhos e lançamentos da comunidade.',
    ],
    network: `Cunhado na ${nft.network} com procedência imutável e metadados armazenados no IPFS.`,
    royalties:
      'Direitos autorais do criador: 5% nas vendas secundárias, pagos automaticamente pelos mercados compatíveis.',
    contract: '0x7A42...19E8 · Contrato inteligente verificado.',
  }
}