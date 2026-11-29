import { useEffect, useRef, useState } from 'react'
import type { Nft } from '../types/nft'

const THUMBS = 4

export function NftGallery({ nft }: { nft: Nft }) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // cada NFT tem uma única imagem nos dados: a galeria repete a mesma, como no Figma
  const images = Array.from({ length: THUMBS }, () => nft.image)

  useEffect(() => {
    if (!open) return
    const trigger = triggerRef.current
    const previousOverflow = document.body.style.overflow

    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
      // o botão Fechar é o único elemento focável do modal: o Tab não sai dele
      if (e.key === 'Tab') {
        e.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      trigger?.focus() // devolve o foco para a lupa
    }
  }, [open])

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
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ampliar imagem"
          aria-haspopup="dialog"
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

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${nft.name}, imagem ampliada`}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full overflow-auto bg-surface p-4"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="mb-3 ml-auto block bg-accent px-3 py-1 text-sm font-bold text-bg"
            >
              Fechar
            </button>
            <img
              src={images[active]}
              alt={nft.name}
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}