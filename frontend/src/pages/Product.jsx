import { useParams, useNavigate } from "react-router-dom";
import { FaStar, FaShoppingCart, FaCheck, FaMinus, FaPlus } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import { useCart } from "../Context/CartContext";
import api from "../api/axios";
import RelatedProducts from "../components/RelatedProducts";
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Truck, 
  Shield, 
  RotateCcw,
  Star,
  MessageCircle
} from "lucide-react";
import { useWishlist } from "../Context/WishlistContext";

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  // Magnifier states
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 });
  const imageRef = useRef(null);

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchProduct = async () => {
    const { data } = await api.get(`/products/${id}`);
    setProduct(data.product);
    setSelectedImage(data.product.images[0]?.url);
  };

  // Magnifier handler
  const handleMouseMove = (e) => {
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMagnifierPosition({ x, y });
  };

  const handleAddToCart = () => {
    addToCart({ ...product, qty });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (!product)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="relative">
          <div className="h-20 w-20 animate-spin rounded-full border-4 border-gray-200 dark:border-gray-700 border-t-blue-600"></div>
          <div className="absolute inset-0 h-20 w-20 animate-ping rounded-full border-4 border-blue-600/20"></div>
        </div>
        <p className="mt-6 text-gray-500 dark:text-gray-400 font-medium animate-pulse">
          Loading product...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-200/10 dark:bg-blue-500/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-200/10 dark:bg-purple-500/5 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="relative container mx-auto px-4 py-6 sm:py-8 md:py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="group mb-6 sm:mb-8 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-300 animate-slideDown"
        >
          <ArrowLeft className="group-hover:-translate-x-1 transition-transform" size={20} />
          <span className="font-medium">Back to Products</span>
        </button>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          
          {/* LEFT - Images */}
          <div className="animate-slideInLeft">
            {/* Main Image with Magnifier */}
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden group">
              <div
                ref={imageRef}
                className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] cursor-crosshair"
                onMouseEnter={() => setShowMagnifier(true)}
                onMouseLeave={() => setShowMagnifier(false)}
                onMouseMove={handleMouseMove}
              >
                <img
                  src={selectedImage}
                  alt={product.title}
                  className="w-full h-full object-contain transition-transform duration-300"
                />

                {/* Magnifier Glass Overlay */}
                {showMagnifier && (
                  <div
                    className="absolute right-0 top-0 w-64 h-64 border-4 border-blue-500 rounded-lg shadow-2xl overflow-hidden bg-white dark:bg-gray-900 pointer-events-none animate-fadeIn"
                    style={{
                      backgroundImage: `url(${selectedImage})`,
                      backgroundPosition: `${magnifierPosition.x}% ${magnifierPosition.y}%`,
                      backgroundSize: '250%',
                      backgroundRepeat: 'no-repeat',
                    }}
                  >
                    <div className="absolute inset-0 border-2 border-blue-400/50 rounded-lg"></div>
                  </div>
                )}
              </div>

              {/* Wishlist & Share */}
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleWishlist(product);
                  }}
                  className={`p-3 rounded-full backdrop-blur-md transition-all duration-300 ${
                    isWishlisted(product?._id)
                      ? 'bg-red-500 text-white scale-110' 
                      : 'bg-white/90 dark:bg-gray-800/90 text-gray-700 dark:text-gray-300 hover:scale-110'
                  }`}
                >
                  <Heart size={20} className={isWishlisted(product?._id) ? 'fill-current' : ''} />
                </button>
                <button className="p-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-full text-gray-700 dark:text-gray-300 hover:scale-110 transition-transform">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4 overflow-x-auto pb-2 scrollbar-hide">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img.url}
                  onClick={() => setSelectedImage(img.url)}
                  className={`h-20 w-20 sm:h-24 sm:w-24 object-cover cursor-pointer rounded-xl border-2 transition-all duration-300 flex-shrink-0 ${
                    selectedImage === img.url
                      ? "border-blue-600 scale-105 shadow-lg"
                      : "border-gray-300 dark:border-gray-700 hover:border-blue-400 hover:scale-105"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT - Details */}
          <div className="space-y-6 animate-slideInRight">
            {/* Title & Rating */}
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
                {product.title}
              </h1>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 px-3 py-1.5 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                  <Star className="fill-yellow-500 text-yellow-500" size={18} />
                  <span className="font-bold text-yellow-700 dark:text-yellow-400">
                    {product.averageRating}
                  </span>
                </div>
                <span className="text-gray-600 dark:text-gray-400">
                  ({product.numReviews} reviews)
                </span>
              </div>
            </div>

            {/* Features */}
            {product.features?.length > 0 && (
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-5 border border-blue-200 dark:border-blue-800">
                <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <FaCheck className="text-green-600" />
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Price */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-lg">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="font-semibold text-gray-700 dark:text-gray-300">Quantity:</span>
              <div className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700 p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <FaMinus size={14} />
                </button>

                <span className="text-xl font-bold min-w-[40px] text-center">{qty}</span>

                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <FaPlus size={14} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                className="group relative flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 text-white dark:text-gray-900 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <FaShoppingCart className="relative" />
                <span className="relative">{addedToCart ? 'Added!' : 'Add to Cart'}</span>
              </button>

              <button
                onClick={() => {
                  addToCart({ ...product, qty });
                  navigate("/cart");
                }}
                className="group relative flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <span className="relative">Buy Now</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="flex flex-col items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <Truck className="text-green-600 dark:text-green-400" size={24} />
                <span className="text-xs font-medium text-center text-gray-700 dark:text-gray-300">
                  Free Delivery
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <Shield className="text-blue-600 dark:text-blue-400" size={24} />
                <span className="text-xs font-medium text-center text-gray-700 dark:text-gray-300">
                  Secure Payment
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <RotateCcw className="text-purple-600 dark:text-purple-400" size={24} />
                <span className="text-xs font-medium text-center text-gray-700 dark:text-gray-300">
                  Easy Returns
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mb-12 animate-slideUp">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl sm:text-3xl font-bold mb-5 flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
              Product Description
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mb-12 animate-slideUp animation-delay-200">
          <div className="flex items-center gap-3 mb-6">
            <MessageCircle className="text-blue-600 dark:text-blue-400" size={28} />
            <h2 className="text-2xl sm:text-3xl font-bold">Customer Reviews</h2>
          </div>

          {/* No write-review form here; reviews are read-only on product page */}

          {product.reviews.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-200 dark:border-gray-700 shadow-lg">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="text-gray-400" size={40} />
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-lg">No reviews yet</p>
              <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">Be the first to review this product!</p>
            </div>
          ) : (
            <div className="grid gap-5">
              {product.reviews.map((r, index) => (
                <div
                  key={r._id}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 animate-fadeInUp"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {r.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong className="text-base sm:text-lg text-gray-900 dark:text-white">
                          {r.name}
                        </strong>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={i < r.rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300 dark:text-gray-600'}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-sm font-bold">
                      {r.rating}★
                    </span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {r.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        <div className="animate-slideUp animation-delay-400">
          <RelatedProducts
            currentProductId={product._id}
            category={product.category}
          />
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
          animation-fill-mode: both;
        }

        .animate-slideDown {
          animation: slideDown 0.5s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.6s ease-out;
        }

        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out;
        }

        .animate-float {
          animation: float 20s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 25s ease-in-out infinite 2s;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
