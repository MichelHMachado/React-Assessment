import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";
import { getProductRequest } from "../services/api";
import type { Product } from "../types/Product";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  async function fetchProduct() {
    setLoading(true);
    setError("");

    try {
      const res = await getProductRequest(id!);
      setProduct(res.data.data);
    } catch (err: any) {
      console.error(err);

      const message =
        err?.response?.data?.message || "Failed to load product details.";

      toast.error(message);
      setError(message);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) return <Spinner />;

  if (error) {
    return (
      <div className="text-white text-center mt-20 px-6">
        <h2 className="text-2xl font-semibold mb-4">Unable to load product</h2>
        <p className="text-gray-400 mb-6">{error}</p>

        <div className="flex justify-center gap-4">
          <button
            onClick={fetchProduct}
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
          >
            Try Again
          </button>

          <button
            onClick={() => navigate(-1)}
            className="bg-gray-700 hover:bg-gray-600 px-5 py-2 rounded-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-white text-center mt-20 px-6">
        <p className="text-2xl font-semibold mb-4">Product not found.</p>
        <button
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black text-white px-6 py-20">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
        <div className="absolute left-0 right-0 top-[-10%] h-[900px] w-[900px] mx-auto rounded-full bg-[radial-gradient(circle_350px_at_50%_250px,#ffffff25,#000000)]" />
      </div>

      <button
        onClick={() => navigate(-1)}
        className="mb-10 bg-gray-700 px-4 py-2 rounded hover:bg-gray-600"
      >
        ← Back
      </button>

      <div className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-xl p-10 backdrop-blur-lg shadow-lg">
        <div className="flex flex-col md:flex-row gap-10">
          <div className="flex-shrink-0 flex items-center justify-center bg-white/10 rounded-lg p-4">
            {product.images?.length ? (
              product.images.map((image) => (
                <img
                  key={image}
                  src={image}
                  alt={product.name}
                  className="w-64 h-64 object-contain"
                />
              ))
            ) : (
              <div className="text-gray-400 italic">No images available</div>
            )}
          </div>

          <div className="flex flex-col text-left">
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

            <p className="text-gray-300 text-lg mb-6">{product.description}</p>

            <p className="text-2xl font-bold text-blue-400 mb-6">
              ${product.price}
            </p>

            <button
              onClick={async () => {
                try {
                  await addToCart(product);
                  toast.success("Added to cart!");
                } catch {
                  toast.error("Unable to add to cart.");
                }
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-lg transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
