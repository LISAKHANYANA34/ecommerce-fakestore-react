import { Link, NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function Navbar() {
  const { cart } = useContext(CartContext)
  const count = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <nav className="bg-white border-b">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold">FakeStore</Link>

        <div className="flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) => `hover:text-blue-600 ${isActive ? 'text-blue-600' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => `relative hover:text-blue-600 ${isActive ? 'text-blue-600' : ''}`}
          >
            Cart
            <span className="absolute -top-2 -right-3 text-xs bg-blue-600 text-white rounded-full px-2">
              {count}
            </span>
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
