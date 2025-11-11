import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const ok = await login(email, password);

    if (!ok) {
      setError("Invalid credentials");
      setLoading(false);
      return;
    }

    navigate("/products");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl rounded-xl p-10 w-full max-w-sm"
      >
        <h1 className="text-3xl font-semibold text-white text-center mb-8">
          Welcome Back
        </h1>

        {error && (
          <p className="text-red-400 text-sm text-center mb-4">{error}</p>
        )}

        <label className="block mb-2 text-sm font-medium text-gray-200">
          Email
        </label>
        <input
          type="email"
          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 mb-5 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="block mb-2 text-sm font-medium text-gray-200">
          Password
        </label>
        <input
          type="password"
          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 mb-8 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
