export const initialItems = new Array(10000).fill(0).map((_, i) => {
  return {
    id: i,
    isSelected: i === 9999
  }
})