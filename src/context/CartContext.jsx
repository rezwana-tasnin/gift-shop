import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { products } from '../data/products'
import { useLocalStorage } from '../hooks/useLocalStorage'

const CartContext = createContext(null)

const lineIdFor = ({ id, variantId = '', recipientName = '', wish = '' }) =>
  [id, variantId, recipientName.trim().toLowerCase(), wish.trim().toLowerCase()].join('|')

function syncCartWithCatalog(cartItems) {
  if (!Array.isArray(cartItems)) return []

  return cartItems
    .map((item) => {
      const product = products.find((entry) => entry.id === item.id)
      if (!product) return null
      const variant = product.variants?.find((v) => v.id === item.variantId) ?? product.variants?.[0]
      return {
        lineId: item.lineId ?? lineIdFor(item),
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        variantId: variant?.id ?? '',
        variantLabel: variant?.label ?? '',
        variantHex: variant?.hex ?? '',
        recipientName: item.recipientName ?? '',
        wish: item.wish ?? '',
        quantity: item.quantity,
      }
    })
    .filter(Boolean)
}

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('gift-shop-cart-v10', [])
  const [ribbonColor, setRibbonColor] = useLocalStorage('gift-shop-ribbon-v10', 'clay')
  const [giftNote, setGiftNote] = useLocalStorage('gift-shop-note-v10', '')
  const [isCartOpen, setIsCartOpen] = useState(false)

  const openCart = useCallback(() => setIsCartOpen(true), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])

  const addToCart = useCallback(
    (product, { quantity = 1, variantId, recipientName = '', wish = '' } = {}) => {
      const line = {
        id: product.id,
        variantId: variantId ?? product.variants?.[0]?.id ?? '',
        recipientName,
        wish,
      }
      const lineId = lineIdFor(line)

      setItems((prev) => {
        const existing = prev.find((item) => (item.lineId ?? lineIdFor(item)) === lineId)
        if (existing) {
          return prev.map((item) =>
            (item.lineId ?? lineIdFor(item)) === lineId
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        }
        return [...prev, { ...line, lineId, quantity }]
      })
    },
    [setItems],
  )

  const removeFromCart = useCallback(
    (lineId) => setItems((prev) => prev.filter((item) => (item.lineId ?? lineIdFor(item)) !== lineId)),
    [setItems],
  )

  const updateQuantity = useCallback(
    (lineId, quantity) => {
      setItems((prev) =>
        quantity <= 0
          ? prev.filter((item) => (item.lineId ?? lineIdFor(item)) !== lineId)
          : prev.map((item) =>
              (item.lineId ?? lineIdFor(item)) === lineId ? { ...item, quantity } : item,
            ),
      )
    },
    [setItems],
  )

  const clearCart = useCallback(() => {
    setItems([])
    setGiftNote('')
  }, [setItems, setGiftNote])

  const syncedItems = useMemo(() => syncCartWithCatalog(items), [items])
  const totalItems = syncedItems.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = syncedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const value = useMemo(
    () => ({
      items: syncedItems,
      ribbonColor,
      giftNote,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      setRibbonColor,
      setGiftNote,
      totalItems,
      totalPrice,
      isCartOpen,
      openCart,
      closeCart,
    }),
    [
      syncedItems,
      ribbonColor,
      giftNote,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      setRibbonColor,
      setGiftNote,
      totalItems,
      totalPrice,
      isCartOpen,
      openCart,
      closeCart,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
