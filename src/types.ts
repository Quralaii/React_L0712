export type TableShape = 'rect' | 'desk' | 'low' | 'round'

export interface Product {
  id: number
  name: string
  category: string
  price: number
  oldPrice?: number
  size: string
  material: string
  color: string
  shape: TableShape
  inStock: boolean
  description: string
}
