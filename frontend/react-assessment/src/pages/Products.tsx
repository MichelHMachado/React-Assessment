import { useEffect, useState, useRef } from "react";
import type { Product } from "../types/Product";
import Spinner from "../components/Spinner";
import { getProductsRequest, getCategoriesRequest } from "../services/api";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

type Category = {
  id: string;
  name: string;
  parentId: string | null;
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await getCategoriesRequest();
        setCategories(res.data.data);
      } catch (err) {
        console.error(err);
        toast.error("Unable to load categories. Please try again later.");
      }
    }

    fetchCategories();
  }, []);

  async function fetchProducts(reset = false) {
    setLoading(true);
    setError("");

    try {
      const res = await getProductsRequest(page, 12, {
        search,
        category,
      });

      const { products: newProducts, pagination } = res.data.data;

      if (reset) {
        setProducts(newProducts);
      } else {
        setProducts((prev) => [...prev, ...newProducts]);
      }

      setPages(pagination.pages);
    } catch (err: any) {
      console.error(err);

      const message =
        err?.response?.data?.message ||
        "Something went wrong while loading products.";

      toast.error(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [page]);

  useEffect(() => {
    setProducts([]);
    setPage(1);
    fetchProducts(true);
  }, [search, category]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && !loading && page < pages) {
          setPage((p) => p + 1);
        }
      },
      { threshold: 1 }
    );

    const current = loaderRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [loading, page, pages]);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden text-white">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
        <div className="absolute left-0 right-0 top-[-10%] h-[900px] w-[900px] mx-auto rounded-full bg-[radial-gradient(circle_350px_at_50%_250px,#ffffff25,#000000)]" />
      </div>

      <div className="flex flex-col items-center text-center px-6 pt-16 pb-32">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">Products</h1>

        <div className="w-full max-w-4xl flex flex-col sm:flex-row gap-4 mb-10">
          <input
            type="text"
            placeholder="Search products by name or category..."
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="relative w-full sm:w-60">
            <select
              className="w-full appearance-none bg-white/10 border border-white/20 rounded-lg px-4 py-3 pr-10 text-gray-100 focus:ring-2 focus:ring-blue-500 transition"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option className="bg-gray-900" value="">
                All Categories
              </option>

              {categories
                .filter((c) => c.parentId === null)
                .map((parent) => {
                  const children = categories.filter(
                    (child) => child.parentId === parent.id
                  );

                  if (children.length === 0) {
                    return (
                      <option
                        key={parent.id}
                        value={parent.id}
                        className="bg-gray-900 text-gray-200"
                      >
                        {parent.name}
                      </option>
                    );
                  }

                  if (children.length === 1) {
                    const onlyChild = children[0];
                    return (
                      <option
                        key={onlyChild.id}
                        value={onlyChild.id}
                        className="bg-gray-900 text-gray-200"
                      >
                        {onlyChild.name}
                      </option>
                    );
                  }

                  return (
                    <optgroup
                      key={parent.id}
                      label={parent.name}
                      className="bg-gray-900 font-bold"
                    >
                      {children.map((child) => (
                        <option
                          key={child.id}
                          value={child.id}
                          className="bg-gray-900 text-gray-200"
                        >
                          {child.name}
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
            </select>

            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-300">
              <svg
                className="w-5 h-5 opacity-80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>

        {error && (
          <div className="text-red-400 bg-red-900/20 border border-red-700/40 px-4 py-3 rounded-lg mb-8 max-w-lg">
            {error}
          </div>
        )}

        {!loading && products.length === 0 && !error && (
          <div className="text-gray-400 italic mt-10 text-lg">
            No products found. Try adjusting your search or filters.
          </div>
        )}

        <div className="mt-6 w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="border border-white/10 bg-white/5 backdrop-blur-lg p-6 rounded-xl shadow-md hover:scale-[1.02] transition"
            >
              <div className="flex items-center justify-center bg-white/10 rounded-lg mb-4">
                {product.images.map((image) => (
                  <img
                    key={image}
                    src={image}
                    alt={product.name}
                    className="w-40 h-40"
                  />
                ))}
              </div>

              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-400 text-sm mb-4">
                {product.description}
              </p>
            </Link>
          ))}

          <div ref={loaderRef} className="h-10"></div>
        </div>

        {loading && <Spinner />}
      </div>
    </div>
  );
}
