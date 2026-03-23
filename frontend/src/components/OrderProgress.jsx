import { getOrderStatus } from "../utils/orderStatus";

export default function OrderProgress({ createdAt }) {
  const status = getOrderStatus(createdAt);

  const steps = [
    { key: "ordered", label: "Ordered" },
    { key: "shipped", label: "Shipped" },
    { key: "out_for_delivery", label: "Out for delivery" },
    { key: "delivered", label: "Delivered" },
  ];

  const currentIndex = steps.findIndex((s) => s.key === status);

  return (
    <div className="w-full mt-8">
      {/* PROGRESS BAR */}
      <div className="relative flex items-center">
        {/* Background line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-300 rounded" />

        {/* Active line */}
        <div
          className="absolute top-1/2 left-0 h-1 bg-green-500 rounded transition-all duration-500"
          style={{
            width: `${(currentIndex / (steps.length - 1)) * 100}%`,
          }}
        />

        {/* STEPS */}
        {steps.map((step, index) => {
          const isCompleted = index <= currentIndex;
          const isActive = index === currentIndex;

          return (
            <div
              key={step.key}
              className="relative flex-1 flex flex-col items-center"
            >
              {/* CIRCLE */}
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  border-2
                  ${
                    isCompleted
                      ? "bg-green-500 border-green-500 text-white"
                      : "bg-white border-gray-400 text-gray-400"
                  }
                  ${isActive ? "ring-4 ring-green-200" : ""}
                `}
              >
                ✓
              </div>

              {/* LABEL */}
              <p
                className={`mt-2 text-sm font-medium
                  ${isCompleted ? "text-green-600" : "text-gray-500"}
                `}
              >
                {step.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* DELIVERED MESSAGE */}
      {status === "delivered" && (
        <p className="mt-6 text-green-600 font-semibold text-center">
          ✅ Product has been delivered
        </p>
      )}
    </div>
  );
}
