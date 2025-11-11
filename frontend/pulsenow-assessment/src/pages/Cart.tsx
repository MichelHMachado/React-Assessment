import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { items, removeFromCart, clearCart, subtotal, totalItems } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="text-white text-center mt-20">
        <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
        <button
          onClick={() => navigate("/products")}
          className="mt-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white px-6 py-20">
      <h1 className="text-4xl font-bold mb-8">Your Cart ({totalItems})</h1>

      <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-lg">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="flex justify-between items-center border-b border-white/10 py-4"
          >
            <div>
              <h2 className="text-xl">{item.product.name}</h2>
              <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
            </div>
            <button
              onClick={() => removeFromCart(item.product.id)}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        ))}

        <p className="text-xl font-bold mt-8">
          Subtotal:{" "}
          <span className="text-blue-400">${subtotal.toFixed(2)}</span>
        </p>

        <button
          onClick={clearCart}
          className="mt-6 bg-gray-700 hover:bg-gray-600 w-full py-2 rounded"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}
