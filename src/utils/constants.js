export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  PRODUCT_DETAILS: (id) => `/products/${id}`,
  CATEGORIES: '/products/categories',
  FEATURED_PRODUCTS: '/products/featured',
  SEARCH_PRODUCTS: '/products/search',
  AUTH_LOGIN: '/auth/login',
  AUTH_REGISTER: '/auth/register',
  AUTH_PROFILE: '/auth/profile',
  ORDERS: '/orders',
  ORDER_DETAILS: (id) => `/orders/${id}`,
}

export const PRODUCT_CATEGORIES = [
  { id: 'mobiles', name: 'Smartphones', slug: 'mobiles' },
  { id: 'laptops', name: 'Laptops', slug: 'laptops' },
  { id: 'audio', name: 'Audio', slug: 'audio' },
  { id: 'wearables', name: 'Wearables', slug: 'wearables' },
  { id: 'accessories', name: 'Accessories', slug: 'accessories' },
  { id: 'gaming', name: 'Gaming', slug: 'gaming' },
]

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
]

export const BRANDS = [
  'Apple',
  'Samsung',
  'Sony',
  'Dell',
  'HP',
  'Lenovo',
  'Asus',
  'LG',
  'Microsoft',
  'Google',
  'OnePlus',
  'Xiaomi',
]

export const PRICE_RANGES = [
  { min: 0, max: 100, label: 'Under $100' },
  { min: 100, max: 300, label: '$100 - $300' },
  { min: 300, max: 500, label: '$300 - $500' },
  { min: 500, max: 1000, label: '$500 - $1000' },
  { min: 1000, max: null, label: 'Over $1000' },
]

export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
}

export const PAYMENT_METHODS = {
  CREDIT_CARD: 'credit_card',
  DEBIT_CARD: 'debit_card',
  PAYPAL: 'paypal',
  APPLE_PAY: 'apple_pay',
  GOOGLE_PAY: 'google_pay',
}