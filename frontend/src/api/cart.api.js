import axios from "./axios";

/* GET CART */
export const getCartAPI = () => axios.get("/cart");

/* ADD TO CART */
/* ADD TO CART */
export const addToCartAPI = (productId, qty = 1) =>
  axios.post(
    "/cart",
    { productId, qty },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );


/* ✅ UPDATE QTY (MATCH BACKEND EXACTLY) */
export const updateQtyAPI = (productId, delta) =>
  axios.put("/cart/qty", { productId, delta });

/* REMOVE ITEM */
export const removeFromCartAPI = (productId) =>
  axios.delete(`/cart/${productId}`);
