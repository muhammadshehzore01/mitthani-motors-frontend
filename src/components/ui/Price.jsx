export default function Price({ price, discount }) {
  return (
    <div>
      {discount ? (
        <div className="flex items-baseline gap-3">
          <div className="text-2xl font-bold text-gray-900">₹{discount}</div>
          <div className="text-sm line-through text-gray-400">₹{price}</div>
        </div>
      ) : (
        <div className="text-2xl font-bold">₹{price}</div>
      )}
    </div>
  );
}
