import { createContext, useCallback, useContext, useMemo } from 'react'
import { products } from '../data/products'
import { useLocalStorage } from '../hooks/useLocalStorage'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage('gift-shop-wishlist', [])

  const isWishlisted = useCallback((id) => ids.includes(id), [ids])

  const toggleWishlist = useCallback(
    (id) => {
      const adding = !ids.includes(id)
      setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
      return adding
    },
    [ids, setIds],
  )

  const items = useMemo(() => products.filter((p) => ids.includes(p.id)), [ids])

  const value = useMemo(
    () => ({ items, count: items.length, isWishlisted, toggleWishlist }),
    [items, isWishlisted, toggleWishlist],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  return useContext(WishlistContext)
}
