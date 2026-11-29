# Arquitetura, decisões e limitações

## Escopo entregue

Catálogo, detalhe do NFT e carrinho, com dados locais. Esta é uma entrega **parcial** do desafio.
Os requisitos que não foram atendidos estão listados abaixo, sem disfarce.

## Não atendido (e que o enunciado marca como eliminatório ou obrigatório)

- **Stack obrigatória incompleta:** não foram usados TanStack Router, TanStack Query, shadcn/ui,
  MSW, Socket.IO, Playwright nem Lighthouse. Foram usados React Router e `fetch` via Axios com
  estado local (`useState`/`useEffect`).
- **Sem camada de mocks de rede:** os dados são um JSON estático servido pelo Vite/Vercel.
- **Sem tempo real:** nenhum evento `nft.updated` ou `order.updated`.
- **Sem testes E2E** e **sem auditoria Lighthouse.**
- **Fluxos ausentes:** login, cadastro, sessão, favoritos, cupom, pagamento, confirmação de pedido, perfil e carteiras. O botão "Finalizar compra" do carrinho fica desativado e identificado como fora do escopo, para não aparentar sucesso funcional.
- **Fidelidade ao Figma parcial:** as cores seguem os valores do layout, mas a família da fonte não foi identificada e usa a monoespaçada do sistema; o layout mobile não foi verificado quadro a quadro; a tela de detalhes foi feita para desktop.

## Estrutura

```
src/
   components/   cabeçalho, rodapé, hero, banners, diário, recursos, card, skeleton, filtros, paginação, galeria, painel de compra e abas do detalhe
  context/      CartContext (estado do carrinho + localStorage)
    lib/          catalog (filtros, ordenação, paginação), eth (cálculo), format, nftDetails
  pages/        CatalogPage, NftDetailPage, CartPage, NotFoundPage
  services/     nfts (acesso aos dados via Axios)
  types/        tipos do domínio (Nft, categorias, redes)
```

## Decisões

**Estado dos filtros na URL.** Busca, categorias, redes, faixa de preço, ordenação e página são
lidos de `useSearchParams`; não há `useState` para eles. Isso dá refresh e histórico de graça. Valores
inválidos na URL (página ou preço) são ignorados ou ajustados em vez de quebrar a tela.

**Precisão em ETH.** Preços trafegam como string decimal (`"1.19"`). Somas e comparações usam
`BigInt` em unidades de 10⁻¹⁸ (`lib/eth.ts`); `Number` só é usado na ordenação, onde não há
acúmulo. Quantidades são inteiras.

**Carrinho.** Guarda apenas `{ nftId, quantity }` no localStorage; preço e disponibilidade são
lidos dos dados a cada renderização, então o resumo reflete o catálogo atual. A quantidade é
limitada ao estoque e itens esgotados são sinalizados. Se o localStorage estiver indisponível, o
carrinho continua funcionando em memória. A taxa de rede (0,0025 ETH) é fixa e simulada.

**Respostas obsoletas.** Os efeitos que buscam dados descartam a resposta se o componente
foi desmontado ou o NFT mudou antes de ela chegar. A tela de detalhe usa `key={id}` para reiniciar o
estado ao trocar de NFT.

**Acessibilidade.** Foco visível global, `fieldset`/`legend` e `label` nos filtros, `aria-current`
na paginação, `role="status"` e `aria-live` nos feedbacks, `aria-label` nos controles do carrinho,
skeleton ocultado de leitores de tela e animação desativada com `prefers-reduced-motion`.

## Desvios do Figma

- **Faixa de preço:** o layout tem uma barra com duas alças; usei dois sliders nativos (mínimo e
  máximo) com botão "Aplicar", por serem acessíveis por teclado sem dependência extra. Os limites
  vêm dos preços dos dados, não de 0,02–12,30 ETH.
- **Cabeçalho:** Mercado, Criadores, Aprenda e Entrar aparecem desativados (páginas fora do escopo).
  A lupa leva ao catálogo, onde está a busca.
- **Hero:** o carrossel (três pontos) não foi implementado; o botão "Explorar" rola até o catálogo.
- **Abas "Novos lançamentos" e "Em alta":** não implementadas. Os campos `listedAt` e `trending`
  já existem nos dados.
- **Newsletter:** o campo e o botão aparecem desativados e identificados, porque não há backend
  para receber o e-mail; evita aparentar sucesso funcional.
- **Rodapé:** a faixa de recursos, a newsletter e a faixa de contato formam um bloco único e
  aparecem em todas as páginas. Os links de "Coleções" aplicam o filtro no catálogo; os demais
  links e as redes sociais aparecem desativados. Os ícones das redes são SVGs do conjunto Feather
  (MIT). E-mail e telefone são dados de exemplo do layout.
- **Diário da Cunhagem:** conteúdo estático; o "Ler mais" aparece desativado porque as páginas dos
  artigos estão fora do escopo.
  newsletter e rodapé: não implementados. Os campos `listedAt` e `trending` já existem nos dados.
- **Imagens:** exportadas do Figma (4 imagens reaproveitadas pelos 30 NFTs).
- **Detalhe do NFT:** "Comprar" adiciona ao carrinho e abre `/carrinho` (checkout fora do escopo).
  "Favoritar", compartilhar e a aba de avaliações aparecem desativados. A galeria repete a mesma
  imagem, porque cada NFT tem uma só nos dados; a lupa abre um `<dialog>` nativo. As etiquetas de
  edição são apenas informativas. "Mais desta coleção" lista só NFTs da mesma categoria, sem
  carrossel. Rótulos "Contrato" e "Direitos autorais" corrigidos, pois estavam trocados no layout.
- **Dados derivados:** token, avaliações, atributos e textos longos são simulados por
  `lib/nftDetails.ts` a partir do próprio NFT, de forma determinística. A nota (4,5) é fixa.

## Próximos passos, se houvesse mais tempo

1. Migrar rotas e dados para TanStack Router e TanStack Query.
2. Camada de rede com MSW (REST e Socket.IO) e cenários de falha.
3. Autenticação, favoritos, cupom e checkout idempotente.
4. Testes Playwright e auditoria Lighthouse.
