import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export interface CartItem {
  nftId: string
  quantity: number
}

interface CartValue {
  items: CartItem[]
  count: number
  add: (nftId: string, quantity: number, max: number) => void
  setQuantity: (nftId: string, quantity: number, max: number) => void
  remove: (nftId: string) => void
}

const STORAGE_KEY = 'kurio:cart'
const CartContext = createContext<CartValue | null>(null)

function load(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data: unknown = raw ? JSON.parse(raw) : []
    if (!Array.isArray(data)) return []
    return data.filter(
      (i): i is CartItem =>
        typeof i?.nftId === 'string' &&
        Number.isInteger(i?.quantity) &&
        i.quantity > 0,
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // storage indisponível: o carrinho continua funcionando em memória
    }
  }, [items])

  const add = useCallback((nftId: string, quantity: number, max: number) => {
    setItems((prev) => {
      const current = prev.find((i) => i.nftId === nftId)?.quantity ?? 0
      const next = Math.min(current + quantity, max)
      if (next <= 0) return prev
      return current
        ? prev.map((i) => (i.nftId === nftId ? { ...i, quantity: next } : i))
        : [...prev, { nftId, quantity: next }]
    })
  }, [])

  const setQuantity = useCallback(
    (nftId: string, quantity: number, max: number) => {
      const next = Math.max(1, Math.min(quantity, max))
      setItems((prev) =>
        prev.map((i) => (i.nftId === nftId ? { ...i, quantity: next } : i)),
      )
    },
    [],
  )

  const remove = useCallback((nftId: string) => {
    setItems((prev) => prev.filter((i) => i.nftId !== nftId))
  }, [])

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      add,
      setQuantity,
      remove,
    }),
    [items, add, setQuantity, remove],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart deve ser usado dentro de CartProvider')
  return ctx
}