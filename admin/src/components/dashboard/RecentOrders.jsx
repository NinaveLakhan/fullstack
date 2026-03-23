export default function RecentOrders({ orders }) {

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
      <div className="font-semibold mb-2">Recent Orders</div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left">
              <th className="py-2">Order ID</th>
              <th className="py-2">Customer</th>
              <th className="py-2">Total</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-t">
                <td className="py-2">{o._id}</td>
                <td className="py-2">{o.user?.name}</td>
                <td className="py-2">₹{o.totalPrice}</td>
                <td className="py-2 capitalize">{o.orderStatus}</td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td className="py-2" colSpan={4}>
                  No recent orders
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
