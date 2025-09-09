import React, { useState } from 'react'
import { CATEGORIES } from '../storeData.js'

export default function InventoryForm({ onSubmit, initial }) {
  const [form, setForm] = useState(() => (initial ? {
    name: initial.name, category: initial.category, price: initial.price, stock: initial.stock
  } : { name: '', category: CATEGORIES[0], price: 1, stock: 1 }))

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim()) return alert('Please enter a name')
    if (form.price < 0) return alert('Price must be >= 0')
    if (form.stock < 0) return alert('Stock must be >= 0')
    onSubmit(form)
    if (!initial) {
      setForm({ name: '', category: CATEGORIES[0], price: 1, stock: 1 })
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Item name (e.g., Chips)"
        value={form.name}
        onChange={handleChange}
      />
      <select name="category" value={form.category} onChange={handleChange}>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input
        name="price"
        type="number"
        min="0"
        step="0.01"
        value={form.price}
        onChange={handleChange}
        placeholder="Price"
      />
      <input
        name="stock"
        type="number"
        min="0"
        step="1"
        value={form.stock}
        onChange={handleChange}
        placeholder="Stock"
      />
      <button type="submit">{initial ? 'Update' : 'Add Item'}</button>
    </form>
  )
}
