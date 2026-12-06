export const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name: A–Z' },
]

export function filterProducts(products, { query = '', category = 'all', sort = 'featured' } = {}) {
  const normalized = query.trim().toLowerCase()

  const result = products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category
    const matchesQuery =
      !normalized ||
      [product.name, product.tagline, product.description, product.category]
        .join(' ')
        .toLowerCase()
        .includes(normalized)

    return matchesCategory && matchesQuery
  })

  if (sort === 'price-asc') return [...result].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return [...result].sort((a, b) => b.price - a.price)
  if (sort === 'name') return [...result].sort((a, b) => a.name.localeCompare(b.name))
  return result
}

export function findProductById(products, id) {
  return products.find((product) => product.id === id)
}
