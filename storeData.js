export const CATEGORIES = ['Snacks', 'Drinks', 'Household', 'Personal Care']

export const storeDetails = {
  name: 'Corner Convenience',
  address: '123 Main St, Anywhere, USA',
  hours: [
    { day: 'Mon–Fri', open: '7:00 AM', close: '10:00 PM' },
    { day: 'Sat–Sun', open: '8:00 AM', close: '10:00 PM' }
  ],
  phone: '(555) 123-4567'
}

export const initialItems = [
  { id: 'i-1', name: 'Chips', category: 'Snacks', price: 2.49, stock: 30 },
  { id: 'i-2', name: 'Soda', category: 'Drinks', price: 1.79, stock: 50 },
  { id: 'i-3', name: 'Bottled Water', category: 'Drinks', price: 1.00, stock: 80 },
  { id: 'i-4', name: 'Toilet Paper (4-pack)', category: 'Household', price: 3.99, stock: 20 },
  { id: 'i-5', name: 'Toothpaste', category: 'Personal Care', price: 2.99, stock: 15 }
]
