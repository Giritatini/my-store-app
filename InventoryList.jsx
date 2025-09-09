export default function InventoryList({ items, onEdit, onDelete, onAddToCart }) {
  if (!items.length) {
    return <div className="card">No items match your filters.</div>
  }

  return (
    <div className="grid">
      {items.map(item => (
        <div key={item.id} className="card">
          <div className="row" style={{ border: 'none', padding: 0 }}>
            <div className="name">{item.name}</div>
            <div>${item.price.toFixed(2)}</div>
            <div>{item.category}</div>
            <div>Stock: {item.stock}</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => onAddToCart(item.id)}>Add</button>
              <button onClick={() => onEdit(item.id)}>Edit</button>
              <button onClick={() => onDelete(item.id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
