# Kurio · Marketplace de NFTs

Solução parcial do desafio técnico de frontend (NFT Marketplace), feita em React e TypeScript.
Esta entrega cobre um **escopo reduzido**: catálogo, detalhe do NFT e carrinho.
O que ficou de fora, e por quê, está descrito em [ARCHITECTURE.md](./ARCHITECTURE.md).

- Repositório: https://github.com/AlejandroDevv/nft-marketplace
- Aplicação publicada: https://nft-marketplace-nine-lovat.vercel.app/

## Stack usada

React, TypeScript, Vite, Tailwind CSS, Axios e React Router.

## Como executar

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # verificação de tipos + build de produção
npm run preview    # serve o build localmente
npm run lint       # análise estática
```

Não há variáveis de ambiente, backend nem credenciais: os dados vêm de `public/data/nfts.json`.

## O que está implementado

- **Início:** hero, catálogo com busca, filtros (coleções, faixa de preço e rede), ordenação e
  paginação (9 por página), banners de destaque, Diário da Cunhagem, faixa de recursos e rodapé.
- **URL como estado:** busca, filtros, preço, ordenação e página ficam na URL e sobrevivem a
  refresh e ao histórico do navegador. Mudar um filtro volta para a página 1.
- **Detalhe do NFT** (`/nft/:id`): galeria com ampliação da imagem (modal acessível), preço,
  edição, quantidade limitada ao estoque, botão "Comprar" (adiciona ao carrinho e abre o carrinho),
  abas de detalhes e "Mais desta coleção". Acesso direto, NFT inexistente e NFT esgotado tratados.
- **Carrinho** (`/carrinho`): adicionar, alterar quantidade, remover, subtotal, taxa de rede e
  total, com cálculo preciso em ETH. Persiste após refresh (localStorage).
- **Rotas inexistentes:** página de "não encontrado".
- **Estados de interface:** skeleton com shimmer (respeita `prefers-reduced-motion`), erro com nova
  tentativa e resultado vazio.

## Como reproduzir os casos de borda

| Caso                     | Como ver                                                       |
| ------------------------ | -------------------------------------------------------------- |
| NFT inexistente          | abrir `/nft/999`                                               |
| NFT esgotado             | abrir `/nft/5`                                                 |
| Rota inexistente         | abrir `/qualquer-coisa`                                        |
| Página fora do intervalo | abrir `/?page=999` (cai na última página)                      |
| Resultado vazio          | buscar por `zzz`                                               |
| Skeleton                 | DevTools → Network → Slow 4G → recarregar                      |
| Erro de carregamento     | DevTools → Network → Offline → recarregar → "Tentar novamente" |
| Imagem ampliada          | em `/nft/1`, clicar na lupa sobre a imagem (Esc fecha)         |
| Lupa do cabeçalho        | leva ao catálogo com o cursor no campo de busca                |

## Dados de exemplo

`public/data/nfts.json` tem 30 NFTs. Os 9 primeiros vêm do layout; o restante é gerado de forma
determinística por `scripts/expand-nfts.mjs` (rodar de novo produz o mesmo resultado):

```bash
node scripts/expand-nfts.mjs
```

Categorias e redes dos NFTs são inventadas para exercitar os filtros.

## Uso de IA

Usei o Claude (Anthropic) como assistente durante o desenvolvimento, em formato de pair
programming: ele gerou a maior parte do código e da estrutura, e eu defini o escopo reduzido,
adaptei o layout do Figma, executei e testei cada etapa, depurei os problemas que apareceram
(nomes de arquivo, cache do Vite, avisos de lint, comportamento do modal) e decidi o que ficaria
fora da entrega. Considerei o prazo de 2 dias incompatível com o escopo completo do desafio e
priorizei entregar uma parte funcional e bem documentada.
