import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

export default function NavbarUser() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/products");
  }

  return (
    <div className="hidden md:flex items-center gap-6">
      {user && <span className="text-gray-400 text-sm">{user.email}</span>}

      <Link to="/cart" className="relative">
        <span className="text-gray-300 hover:text-white transition">Cart</span>
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-3 bg-blue-600 text-white text-xs rounded-full px-2 py-0.5">
            {totalItems}
          </span>
        )}
      </Link>

      <Link to="/profile" className="text-gray-300 hover:text-white transition">
        Profile
      </Link>

      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition"
      >
        Logout
      </button>
    </div>
  );
}
