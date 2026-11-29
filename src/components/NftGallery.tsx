import { useRef, useState } from 'react'
import type { Nft } from '../types/nft'

const THUMBS = 4

export function NftGallery({ nft }: { nft: Nft }) {
  const [active, setActive] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)

  // cada NFT tem uma única imagem nos dados: a galeria repete a mesma, como no Figma
  const images = Array.from({ length: THUMBS }, () => nft.image)

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row md:gap-7">
      <ul
        aria-label="Imagens do NFT"
        className="flex gap-3 md:w-25 md:flex-col md:gap-4"
      >
        {images.map((src, i) => (
          <li key={i} className="w-20 md:w-full">
            <button
              onClick={() => setActive(i)}
              aria-label={`Ver imagem ${i + 1} de ${THUMBS}`}
              aria-pressed={i === active}
              className={`block w-full overflow-hidden rounded-xl border-2 ${
                i === active ? 'border-nav' : 'border-transparent'
              }`}
            >
              <img src={src} alt="" className="aspect-square w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>

      <div className="relative flex-1 bg-surface p-5">
        <img
          src={images[active]}
          alt={nft.name}
          fetchPriority="high"
          className="aspect-square w-full rounded-2xl object-cover"
        />
        <button
          onClick={() => dialogRef.current?.showModal()}
          aria-label="Ampliar imagem"
          className="absolute right-7 top-7 flex h-8 w-8 items-center justify-center rounded-full bg-bg text-text"
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>
      </div>

      {/* diálogo nativo: já prende o foco, fecha com Esc e devolve o foco ao botão */}
      <dialog
        ref={dialogRef}
        aria-label={`${nft.name}, imagem ampliada`}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
        className="m-auto max-h-[90vh] max-w-[90vw] bg-surface p-4 text-text backdrop:bg-black/80"
      >
        <button
          onClick={() => dialogRef.current?.close()}
          className="mb-3 ml-auto block bg-accent px-3 py-1 text-sm font-bold text-bg"
        >
          Fechar
        </button>
        <img
          src={images[active]}
          alt={nft.name}
          className="max-h-[75vh] w-auto max-w-full object-contain"
        />
      </dialog>
    </div>
  )
}