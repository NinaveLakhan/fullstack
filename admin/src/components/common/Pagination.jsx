export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center gap-2 mt-4">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        className="px-3 py-1 border rounded"
      >
        Prev
      </button>
      <span className="text-sm">
        Page {page} of {totalPages}
      </span>
      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        className="px-3 py-1 border rounded"
      >
        Next
      </button>
    </div>
  );
}
