import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import api from "../api/axios";

const CATEGORY_GROUPS = {
  fashion: ["Fashion", "Clothing", "Shoes", "Accessories"],
  electronics: ["Mobiles", "Laptops", "Electronics", "Accessories"],
};

const getCategoryGroup = (category) => {
  for (const group in CATEGORY_GROUPS) {
    if (CATEGORY_GROUPS[group].includes(category)) {
      return CATEGORY_GROUPS[group];
    }
  }
  return [];
};

export default function RelatedProducts({ currentProductId, category }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchRelated();
  }, [category, currentProductId]);

  const fetchRelated = async () => {
    try {
      const { data } = await api.get("/products", {
        params: { category },
      });
      setProducts(data.products || []);
    } catch (err) {
      console.error(err);
    }
  };

  const relatedCategories = getCategoryGroup(category);

  let related = products.filter(
    (item) =>
      item._id !== currentProductId &&
      relatedCategories.includes(item.category)
  );

  // ❌ NO RANDOM FALLBACK (IMPORTANT)
  related = related.slice(0, 4);

  if (related.length === 0) return null;

  return (
    <div className="mt-16 text-gray-900 dark:text-white">
      <h2 className="font-bold text-xl mb-5">Related Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 items-stretch">
        {related.map((item) => (
          <ProductCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
}
