import { createContext, useContext, useEffect, useState } from "react";
import {
  getCartRequest,
  addToCartRequest,
  updateCartItemRequest,
  removeFromCartRequest,
  clearCartRequest,
} from "../services/api";
import type { Product } from "../types/Product";
import type { CartContextType, CartItem } from "../types/Cart";

const CartContext = createContext<CartContextType>({
  items: [],
  subtotal: 0,
  totalItems: 0,
  addToCart: async () => {},
  updateQuantity: async () => {},
  removeFromCart: async () => {},
  clearCart: async () => {},
  refreshCart: async () => {},
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);

  async function refreshCart() {
    const res = await getCartRequest();
    setItems(res.data.data.items);
    setSubtotal(res.data.data.subtotal);
  }

  useEffect(() => {
    refreshCart();
  }, []);

  async function addToCart(product: Product) {
    await addToCartRequest(product.id, 1);
    await refreshCart();
  }

  async function updateQuantity(productId: string, quantity: number) {
    await updateCartItemRequest(productId, quantity);
    await refreshCart();
  }

  async function removeFromCart(productId: string) {
    await removeFromCartRequest(productId);
    await refreshCart();
  }

  async function clearCart() {
    await clearCartRequest();
    await refreshCart();
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        subtotal,
        totalItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
