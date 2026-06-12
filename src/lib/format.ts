export function formatPrice(value: number) {
  return `${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so'm`
}
