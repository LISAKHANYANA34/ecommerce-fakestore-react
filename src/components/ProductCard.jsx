import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { money } from '../utils/format'

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext)

  return (
    <div className="bg-white rounded-2xl shadow p-4 flex flex-col">
      <div className="h-48 flex items-center justify-center">
        <img src={product.image} alt={product.title} className="max-h-44 object-contain" />
      </div>
      <h3 className="mt-3 font-medium line-clamp-2 min-h-[3.25rem]">{product.title}</h3>
      <p className="mt-1 text-sm text-gray-500 line-clamp-2">{product.category}</p>
      <div className="mt-3 font-semibold">{money(product.price)}</div>
      <button
        onClick={() => addToCart(product)}
        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2"
      >
        Add to Cart
      </button>
    </div>
  )
}
