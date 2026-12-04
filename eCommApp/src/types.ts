export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
}

export interface CartItem extends Product {
  quantity: number
}

