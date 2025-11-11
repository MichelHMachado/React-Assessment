import { Link } from "react-router-dom";

export default function NavbarLinks() {
  return (
    <Link to="/products" className="text-gray-300 hover:text-white transition">
      Products
    </Link>
  );
}
