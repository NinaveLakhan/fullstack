import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  getCartAPI,
  addToCartAPI,
  updateQtyAPI,
  removeFromCartAPI,
} from "../api/cart.api";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getCartAPI();
      const items = res.data?.cart?.items || [];

      const normalized = items.map((item) => ({
        productId: item.product._id,
        title: item.product.title,
        image: item.product.images?.[0]?.url || "",
        price: item.price,
        quantity: item.quantity,
      }));

      setCart(normalized);
    } catch (err) {
      console.error("Fetch cart failed", err);
      setCart([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (product) => {
    await addToCartAPI(product._id, 1);
    fetchCart();
  };

  const increaseQty = async (productId) => {
    await updateQtyAPI(productId, 1);
    fetchCart();
  };

  const decreaseQty = async (productId) => {
    await updateQtyAPI(productId, -1);
    fetchCart();
  };

  const removeFromCart = async (productId) => {
    await removeFromCartAPI(productId);
    fetchCart();
  };

  /* ✅ THIS WAS MISSING */
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart, // ✅ EXPOSE IT
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
