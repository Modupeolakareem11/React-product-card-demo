export default function ProductCard() {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-80 hover:scale-105 hover:shadow-2xl transition-all duration-300">

      {/* Image Section */}
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
          alt="Running Shoes"
          className="w-full h-56 object-cover"
        />

        {/* Sale Badge */}
        <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          SALE
        </span>

        {/* Favorite Button */}
        <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100">
          ❤️
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="text-2xl font-bold text-gray-900">
          Running Shoes
        </h2>

        <p className="text-gray-600 mt-2">
          Lightweight running shoes designed for all-day comfort.
        </p>

        <div className="flex items-center justify-between mt-6">
          <span className="text-3xl font-bold text-blue-600">
            $89.99
          </span>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition">
            Add to Cart
          </button>
        </div>
      </div>

    </div>
  );
}