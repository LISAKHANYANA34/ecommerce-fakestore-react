import { createContext, useEffect, useMemo, useState } from 'react'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id)
      if (exists) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p)
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const decreaseQty = (id) => {
    setCart(prev => {
      return prev.flatMap(item => {
        if (item.id !== id) return item
        const nextQty = (item.qty || 1) - 1
        return nextQty > 0 ? { ...item, qty: nextQty } : []
      })
    })
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => p.id !== id))
  }

  const clearCart = () => setCart([])

  const total = useMemo(
    () => cart.reduce((sum, i) => sum + (i.price * i.qty), 0),
    [cart]
  )

  const value = { cart, addToCart, removeFromCart, decreaseQty, clearCart, total }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
