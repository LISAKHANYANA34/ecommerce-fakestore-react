import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { money } from '../utils/format'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { cart, removeFromCart, decreaseQty, addToCart, total, clearCart } = useContext(CartContext)

  return (
    <div className="container py-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl shadow p-8 text-center">
          <p>Your cart is empty.</p>
          <Link to="/" className="inline-block mt-4 text-blue-600">Continue shopping →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow divide-y">
            {cart.map(item => (
              <div key={item.id} className="p-4 flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                <div className="flex-1">
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.category}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-2 py-1 border rounded" onClick={() => decreaseQty(item.id)}>-</button>
                  <span className="w-8 text-center">{item.qty}</span>
                  <button className="px-2 py-1 border rounded" onClick={() => addToCart(item)}>+</button>
                </div>
                <div className="w-24 text-right">{money(item.price * item.qty)}</div>
                <button className="text-red-600 ml-2" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
          </div>

          <aside className="bg-white rounded-2xl shadow p-6 h-fit">
            <h2 className="text-xl font-semibold">Order Summary</h2>
            <div className="mt-4 flex justify-between">
              <span>Total</span>
              <span className="font-semibold">{money(total)}</span>
            </div>
            <Link
              to="/checkout"
              className="block text-center mt-6 bg-green-600 hover:bg-green-700 text-white rounded-xl py-2"
            >
              Proceed to Checkout
            </Link>
            <button
              onClick={clearCart}
              className="block w-full text-center mt-3 border rounded-xl py-2"
            >
              Clear Cart
            </button>
          </aside>
        </div>
      )}
    </div>
  )
}
