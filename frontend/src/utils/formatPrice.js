export default function formatPrice(value) {
  const num = Number(value || 0)
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(num)
}
