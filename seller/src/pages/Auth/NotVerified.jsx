export default function NotVerified() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-3">Verification Pending</h2>
        <p className="text-gray-600">
          Your seller account is not verified yet. Please wait for admin approval.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          You will gain access to the seller dashboard once verified.
        </p>
      </div>
    </div>
  );
}
