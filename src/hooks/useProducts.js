import { useMemo } from 'react'
import { products as catalog } from '../data/products'
import { filterProducts, findProductById } from '../utils/filterProducts'
import { useFakeLoading } from './useFakeLoading'

export function useProducts({ query = '', category = 'all', sort = 'featured' } = {}) {
  const filteredProducts = useMemo(
    () => filterProducts(catalog, { query, category, sort }),
    [query, category, sort],
  )

  const loading = useFakeLoading([query, category, sort], 650)

  return { products: catalog, filteredProducts, loading }
}

export function getProductById(id) {
  return findProductById(catalog, id)
}

export function getRelatedProducts(product, limit = 4) {
  const sameCategory = catalog.filter((p) => p.category === product.category && p.id !== product.id)
  const others = catalog.filter((p) => p.category !== product.category && p.id !== product.id)
  return [...sameCategory, ...others].slice(0, limit)
}
