/** Format BDT prices for Gift Shop */
export function formatPrice(amount) {
  return `৳${Number(amount).toLocaleString('en-BD')}`
}
