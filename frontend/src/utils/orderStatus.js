// src/utils/orderStatus.js
export function getOrderStatus(createdAt) {
  const orderDate = new Date(createdAt);
  const today = new Date();

  const diffTime = today - orderDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays >= 5) return "delivered";
  if (diffDays >= 4) return "out_for_delivery";
  if (diffDays >= 2) return "shipped";
  return "ordered";
}
