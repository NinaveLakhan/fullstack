import { createContext, useContext, useEffect, useState } from "react";

const SellerAuthContext = createContext();

export const SellerAuthProvider = ({ children }) => {
  const [seller, setSeller] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedSeller = localStorage.getItem("seller");

    if (storedSeller) {
      const parsedSeller = JSON.parse(storedSeller);
      if (parsedSeller.role === "seller") {
        setSeller(parsedSeller);
      } else {
        localStorage.removeItem("seller");
        localStorage.removeItem("sellerToken");
      }
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    const syncLogout = (e) => {
      if (e.key === "sellerToken" && !e.newValue) {
        setSeller(null);
      }
    };

    window.addEventListener("storage", syncLogout);
    return () => window.removeEventListener("storage", syncLogout);
  }, []);

  const login = (sellerData, token) => {
    localStorage.setItem("seller", JSON.stringify(sellerData));
    localStorage.setItem("sellerToken", token);
    setSeller(sellerData);
  };

  const logout = () => {
    localStorage.removeItem("seller");
    localStorage.removeItem("sellerToken");
    setSeller(null);
  };

  return (
    <SellerAuthContext.Provider value={{ seller, login, logout, loading }}>
      {children}
    </SellerAuthContext.Provider>
  );
};

export const useSellerAuth = () => useContext(SellerAuthContext);
