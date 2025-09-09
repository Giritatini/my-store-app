export default function Cart({ cart, onRemove, onChangeQty, onCheckout }) {
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0)

  return (
    <section className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <div className="card">Your cart is empty.</div>
      ) : (
        <div>
          {cart.map(c => (
            <div className="cart-row" key={c.id}>
              <div>{c.name}</div>
              <div>${c.price.toFixed(2)}</div>
              <div>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={c.qty}
                  onChange={e => onChangeQty(c.id, Number(e.target.value))}
                  style={{ width: 70 }}
                />
              </div>
              <div>
                <button onClick={() => onRemove(c.id)}>Remove</button>
              </div>
            </div>
          ))}
          <div className="total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button style={{ marginTop: 10 }} onClick={onCheckout}>Checkout</button>
        </div>
      )}
    </section>
  )
}
