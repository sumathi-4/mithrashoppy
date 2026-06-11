import { Heart, Star } from "lucide-react";

const ProductCard = ({ product }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-[#f3e7e7] hover:shadow-xl transition-all duration-500">

      {/* Image */}
      <div className="relative overflow-hidden bg-[#fff7f7]">

        {product.isNew && (
          <span className="absolute top-4 left-4 z-10 bg-[#b76e79] text-white text-xs px-3 py-1 rounded-full">
            NEW
          </span>
        )}

        <button className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md">
          <Heart size={18} />
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[320px] object-cover group-hover:scale-105 transition-all duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5">

        <p className="text-sm text-gray-500 mb-2">
          {product.category}
        </p>

        <h3 className="text-xl font-semibold text-[#3d2c2e] mb-3">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="text-sm text-gray-600">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="flex items-center justify-between">

          <p className="text-2xl font-bold text-[#7a4e56]">
            ₹{product.price}
          </p>

          <button className="px-5 py-2 rounded-full bg-[#b76e79] text-white text-sm hover:bg-[#9d5c67] transition-all">
            Add
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;