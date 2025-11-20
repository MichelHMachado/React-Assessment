// src/components/navbar/MobileMenu.tsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

export default function MobileMenu({ open, setOpen }: any) {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  if (!open) return null;

  return (
    <div className="md:hidden mt-3 px-2 py-3 flex flex-col justify-start gap-4 bg-gray-800/60 border border-gray-700 rounded-lg backdrop-blur-lg animate-fadeIn">
      <Link
        onClick={() => setOpen(false)}
        to="/products"
        className="text-gray-300 hover:text-white transition"
      >
        Products
      </Link>

      <Link
        onClick={() => setOpen(false)}
        to="/cart"
        className="flex gap-4 align-middle text-gray-300 hover:text-white transition"
      >
        Cart
        {totalItems > 0 && (
          <span className=" bg-blue-600 text-white text-xs rounded-full px-2 py-0.5">
            {totalItems}
          </span>
        )}
      </Link>

      {user && <span className="text-gray-400 text-sm">{user.email}</span>}

      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition"
      >
        Logout
      </button>
    </div>
  );
}
