import { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'
import { money } from '../utils/format'
import { Link, useNavigate } from 'react-router-dom'

export default function Checkout() {
  const { cart, total, clearCart } = useContext(CartContext)
  const [placing, setPlacing] = useState(false)
  const navigate = useNavigate()

  const placeOrder = async (e) => {
    e.preventDefault()
    setPlacing(true)
    // Simulate a call to a payment/checkout API
    await new Promise(r => setTimeout(r, 1200))
    clearCart()
    navigate('/')
    alert('Order confirmed! (Mock checkout)')
  }

  if (cart.length === 0) {
    return (
      <div className="container py-6">
        <div className="bg-white rounded-2xl shadow p-8 text-center">
          <p>Your cart is empty.</p>
          <Link to="/" className="inline-block mt-4 text-blue-600">Go shopping →</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Checkout</h1>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={placeOrder}>
          <input required placeholder="Full Name" className="border rounded-xl px-3 py-2" />
          <input required type="email" placeholder="Email" className="border rounded-xl px-3 py-2" />
          <input required placeholder="Address" className="md:col-span-2 border rounded-xl px-3 py-2" />
          <input required placeholder="City" className="border rounded-xl px-3 py-2" />
          <input required placeholder="Postal Code" className="border rounded-xl px-3 py-2" />
          <button
            disabled={placing}
            className="md:col-span-2 bg-green-600 hover:bg-green-700 text-white rounded-xl py-2 disabled:opacity-60"
          >
            {placing ? 'Placing order...' : 'Place Order'}
          </button>
        </form>
      </div>

      <aside className="bg-white rounded-2xl shadow p-6 h-fit">
        <h2 className="text-xl font-semibold">Order Summary</h2>
        <ul className="mt-4 space-y-2">
          {cart.map(item => (
            <li key={item.id} className="flex justify-between text-sm">
              <span>{item.title} × {item.qty}</span>
              <span>{money(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between font-semibold">
          <span>Total</span>
          <span>{money(total)}</span>
        </div>
      </aside>
    </div>
  )
}
