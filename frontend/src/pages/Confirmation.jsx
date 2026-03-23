import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Package, Truck, Home } from "lucide-react";

export default function Confirmation() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);

    const countdownInterval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearInterval(countdownInterval);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-yellow-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="confetti-piece confetti-1"></div>
        <div className="confetti-piece confetti-2"></div>
        <div className="confetti-piece confetti-3"></div>
        <div className="confetti-piece confetti-4"></div>
        <div className="confetti-piece confetti-5"></div>
        <div className="confetti-piece confetti-6"></div>
        <div className="confetti-piece confetti-7"></div>
        <div className="confetti-piece confetti-8"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg">
        <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-3xl p-8 sm:p-12 text-center animate-scale-in border border-gray-100 dark:border-gray-700">
          {/* Success Icon with Ripple Effect */}
          <div className="flex justify-center mb-6 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-green-500/20 rounded-full animate-ping-slow"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-28 h-28 bg-green-500/30 rounded-full animate-pulse-slow"></div>
            </div>
            <div className="relative animate-check-bounce">
              <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-full p-6 shadow-xl">
                <CheckCircle
                  size={80}
                  className="text-white"
                  strokeWidth={2.5}
                />
              </div>
            </div>
          </div>

          {/* Celebration Heading */}
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-3 animate-slide-up">
            Order Confirmed! 🎉
          </h1>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-8 animate-slide-up-delay">
            Thank you for your purchase! Your order has been placed successfully.
          </p>

          {/* Order Status Timeline */}
          <div className="bg-gradient-to-r from-yellow-50 to-green-50 dark:from-gray-700 dark:to-gray-700 rounded-2xl p-6 mb-8 animate-fade-in-up">
            <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
              What's Next?
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4 animate-slide-in-left" style={{ animationDelay: "400ms" }}>
                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <CheckCircle size={20} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm">
                    Order Confirmed
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Your order is being processed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 animate-slide-in-left" style={{ animationDelay: "600ms" }}>
                <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center flex-shrink-0 shadow-lg animate-pulse">
                  <Package size={20} className="text-black" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm">
                    Preparing for Dispatch
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    We'll pack your items carefully
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 animate-slide-in-left" style={{ animationDelay: "800ms" }}>
                <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center flex-shrink-0">
                  <Truck size={20} className="text-gray-600 dark:text-gray-400" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm">
                    Out for Delivery
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Track your order in real-time
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Countdown Timer */}
          <div className="mb-6 animate-fade-in" style={{ animationDelay: "1000ms" }}>
            <div className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-6 py-3 rounded-full">
              <div className="relative">
                <svg className="w-6 h-6 transform -rotate-90">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    className="text-gray-300 dark:text-gray-600"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray={`${(countdown / 5) * 62.83} 62.83`}
                    className="text-yellow-500 transition-all duration-1000"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-700 dark:text-gray-300">
                  {countdown}
                </span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Redirecting to home page...
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 animate-fade-in" style={{ animationDelay: "1200ms" }}>
            <button
              onClick={() => navigate("/orders")}
              className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Package size={18} />
              View Orders
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex-1 bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-black font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Home size={18} />
              Go Home
            </button>
          </div>

          {/* Thank You Message */}
          <p className="mt-8 text-xs text-gray-500 dark:text-gray-500 animate-fade-in" style={{ animationDelay: "1400ms" }}>
            We'll send you an email confirmation shortly
          </p>
        </div>

        {/* Floating Elements */}
        <div className="absolute -top-10 -left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-green-400 rounded-full opacity-20 animate-float-delay"></div>
      </div>
      <style jsx>{`
       /* Existing animations */
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-up {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-in-left {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-in-right {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes shake {
  0%, 100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-5px);
  }
  75% {
    transform: translateX(5px);
  }
}

/* New animations for confirmation page */
@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes check-bounce {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

@keyframes ping-slow {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  75%, 100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

@keyframes pulse-slow {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

@keyframes slide-up-delay {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
}

@keyframes float-delay {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-30px) rotate(-180deg);
  }
}

@keyframes confetti-fall {
  0% {
    transform: translateY(-100vh) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

/* Animation classes */
.animate-fade-in {
  animation: fade-in 0.5s ease-out;
}

.animate-slide-in {
  animation: slide-in 0.5s ease-out forwards;
  opacity: 0;
}

.animate-slide-up {
  animation: slide-up 0.4s ease-out;
}

.animate-slide-down {
  animation: slide-down 0.5s ease-out;
}

.animate-slide-in-left {
  animation: slide-in-left 0.6s ease-out forwards;
  opacity: 0;
}

.animate-slide-in-right {
  animation: slide-in-right 0.6s ease-out forwards;
  opacity: 0;
}

.animate-shake {
  animation: shake 0.4s ease-in-out;
}

.animate-scale-in {
  animation: scale-in 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.animate-check-bounce {
  animation: check-bounce 1s ease-in-out infinite;
}

.animate-ping-slow {
  animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.animate-slide-up-delay {
  animation: slide-up-delay 0.8s ease-out 0.2s both;
}

.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out;
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-delay {
  animation: float-delay 8s ease-in-out infinite;
}

/* Confetti pieces */
.confetti-piece {
  position: absolute;
  width: 10px;
  height: 10px;
  background: #ffd700;
  animation: confetti-fall 3s ease-in infinite;
}

.confetti-1 {
  left: 10%;
  animation-delay: 0s;
  background: #ff6b6b;
}

.confetti-2 {
  left: 25%;
  animation-delay: 0.3s;
  background: #4ecdc4;
}

.confetti-3 {
  left: 40%;
  animation-delay: 0.6s;
  background: #ffd700;
}

.confetti-4 {
  left: 55%;
  animation-delay: 0.9s;
  background: #95e1d3;
}

.confetti-5 {
  left: 70%;
  animation-delay: 1.2s;
  background: #ff6b6b;
}

.confetti-6 {
  left: 85%;
  animation-delay: 1.5s;
  background: #ffd700;
}

.confetti-7 {
  left: 20%;
  animation-delay: 1.8s;
  background: #4ecdc4;
  width: 8px;
      `}</style>
    </div>
  );
}