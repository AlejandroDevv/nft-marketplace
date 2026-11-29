import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FeatureStrip } from './FeatureStrip'

const PROFILE = [
  'Meu perfil',
  'Minha coleção',
  'Atividade',
  'Estúdio do criador',
  'Lista de interesse',
]
const HELP = [
  'Central de ajuda',
  'Como comprar NFTs',
  'Carteira e segurança',
  'Política do mercado',
  'Denunciar item',
]
const COLLECTIONS = ['Arte digital', 'Fotografia', 'Música', 'Arte 3D', 'Utilidade']

// ícones do conjunto Feather (licença MIT)
const SOCIAL: { label: string; icon: ReactNode }[] = [
  {
    label: 'Facebook',
    icon: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    label: 'Instagram',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: 'Twitter',
    icon: (
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    ),
  },
  {
    label: 'LinkedIn',
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: 'YouTube',
    icon: (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </>
    ),
  },
]

function Unavailable({ children }: { children: ReactNode }) {
  return (
    <span
      aria-disabled="true"
      title="Página fora do escopo desta entrega"
      className="cursor-not-allowed opacity-60"
    >
      {children}
    </span>
  )
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 font-bold">{title}</h2>
      <ul className="space-y-2 text-sm">{children}</ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto mt-20 max-w-6xl px-6">
      {/* um único retângulo, todo sobre o mesmo fundo */}
      <div className="bg-surface">
        <FeatureStrip />

        <div className="border-t border-accent/30 bg-accent/10">
          <div className="grid gap-4 p-6 text-sm md:grid-cols-4 md:items-center">
            <p className="font-bold tracking-widest">KURIO</p>
            <p>Feito para colecionadores, criadores e cultura</p>
            <p>contato@email.com</p>
            <p>+55 11 4002 8922</p>
          </div>
        </div>

        <div className="grid gap-8 p-6 sm:grid-cols-2 lg:grid-cols-4">
          <Column title="Meu perfil">
            {PROFILE.map((item) => (
              <li key={item}>
                <Unavailable>{item}</Unavailable>
              </li>
            ))}
          </Column>

          <Column title="Central de ajuda">
            {HELP.map((item) => (
              <li key={item}>
                <Unavailable>{item}</Unavailable>
              </li>
            ))}
          </Column>

          <Column title="Coleções">
            {COLLECTIONS.map((c) => (
              <li key={c}>
                <Link
                  to={{
                    pathname: '/',
                    search: new URLSearchParams({ category: c }).toString(),
                  }}
                  onClick={() => window.scrollTo({ top: 0 })}
                  className="hover:text-accent"
                >
                  {c}
                </Link>
              </li>
            ))}
          </Column>

          <div>
            <h2 className="mb-3 font-bold">Redes sociais</h2>
            <ul className="flex flex-wrap gap-2">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <span
                    role="img"
                    aria-label={`${s.label} (indisponível)`}
                    title="Link fora do escopo desta entrega"
                    className="flex h-8 w-8 cursor-not-allowed items-center justify-center rounded-md border border-nav text-nav"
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
                      strokeLinejoin="round"
                    >
                      {s.icon}
                    </svg>
                  </span>
                </li>
              ))}
            </ul>

            <h2 className="mb-2 mt-6 font-bold">Carteiras compatíveis</h2>
            <p className="flex w-fit max-w-full items-center justify-center whitespace-nowrap rounded-full bg-chip px-3 py-1 text-center text-[10px] font-bold tracking-tight text-nav">
              METAMASK · WALLETCONNECT · COINBASE
            </p>
          </div>
        </div>

        <p className="border-t border-accent/30 p-4 text-center text-xs text-muted">
          © 2026 Kurio. Propriedade digital para todos.
        </p>
      </div>
    </footer>
  )
}