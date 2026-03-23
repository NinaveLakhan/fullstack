import { FaHeart } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useWishlist } from "../Context/WishlistContext";
import { useCart } from "../Context/CartContext";

export default function ProductCard({ item }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToCart } = useCart();

  const wished = isWishlisted(item._id);

  // Always free delivery
  const isFreeDelivery = true;

  // Render stars
  const renderStars = () => {
    const rating = item.averageRating || 0;
    return [...Array(5)].map((_, index) => (
      <FaStar
        key={index}
        className={`w-4 h-4 ${
          index < Math.floor(rating) ? "text-yellow-400" : "text-gray-200"
        }`}
      />
    ));
  };

  return (
    <Link
      to={`/product/${item._id}`}
      className="relative flex flex-col h-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 hover:shadow-xl transition-all duration-300 overflow-hidden w-full"
    >
      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(item);
        }}
        className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow"
      >
        {wished ? (
          <FaHeart className="text-red-500" size={16} />
        ) : (
          <FiHeart className="text-gray-500 dark:text-gray-300" size={18} />
        )}
      </button>

      {/* Product Image */}
      <div className="relative w-full h-52 sm:h-64 bg-gray-100 dark:bg-gray-800 overflow-hidden rounded-lg">
        <img
          src={item.images?.[0]?.url || "/placeholder.png"}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Title */}
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2">
          {item.title}
        </h3>

        {/* Price */}
      <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">
  ₹{item.price?.toLocaleString("en-IN") || "0"}
</div>


        {/* Delivery */}
        <div className={`flex items-center gap-2 mb-3`}>
          <span className="text-xs sm:text-sm font-medium text-green-600">
            Free Delivery
          </span>
        </div>

        {/* Rating & Reviews */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">{renderStars()}</div>
          <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
            {item.averageRating?.toFixed(1) || "0.0"}
          </span>
          <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            ({item.numReviews?.toLocaleString("en-IN") || 0} reviews)
          </span>
        </div>

        {/* Add to Cart */}
        <button
          style={{ marginTop: "auto" }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(item);
          }}
          className="w-full bg-yellow-400 hover:bg-yellow-600 text-black font-semibold py-2 rounded-full transition"
        >
          Add to Cart
        </button>
      </div>
    </Link>
  );
}
