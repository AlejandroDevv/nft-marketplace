import { createContext, useContext } from 'react'

export interface CartItem {
  nftId: string
  quantity: number
}

export interface CartValue {
  items: CartItem[]
  count: number
  add: (nftId: string, quantity: number, max: number) => void
  setQuantity: (nftId: string, quantity: number, max: number) => void
  remove: (nftId: string) => void
}

export const CartContext = createContext<CartValue | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart deve ser usado dentro de CartProvider')
  return ctx
}