export interface Concert {
  id: number
  title: string
  category: string
  date: string
  location: string
  price: number
  rating: number
  image: string
}

export interface Category {
  id: number
  name: string
  icon: string
  count: number
  color: string
}