import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { wait } from '../utils/wait'

const OrdersContext = createContext(null)

export const ORDER_STEPS = ['Placed', 'Crafting', 'Shipped', 'Delivered']

/** Simulated progress: advances one step roughly every 2 minutes after placement. */
export function orderStepIndex(order) {
  const minutes = (Date.now() - new Date(order.placedAt).getTime()) / 60000
  return Math.min(ORDER_STEPS.length - 1, Math.floor(minutes / 2))
}

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useLocalStorage('gift-shop-orders', [])

  const placeOrder = useCallback(
    async (order) => {
      await wait(1600)
      const id = `GS-${Date.now().toString(36).toUpperCase().slice(-6)}`
      const full = { ...order, id, placedAt: new Date().toISOString() }
      setOrders((prev) => [full, ...prev])
      return full
    },
    [setOrders],
  )

  const getOrder = useCallback(
    (id) => orders.find((o) => o.id.toLowerCase() === String(id).trim().toLowerCase()),
    [orders],
  )

  const value = useMemo(() => ({ orders, placeOrder, getOrder }), [orders, placeOrder, getOrder])

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

export function useOrders() {
  return useContext(OrdersContext)
}
