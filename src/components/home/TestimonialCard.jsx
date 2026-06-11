import { Star } from "lucide-react";

const TestimonialCard = ({ item }) => {
  return (
    <div className="bg-white rounded-[35px] p-8 border border-[#f2e5e5] hover:shadow-xl transition-all duration-500">

      {/* Stars */}
      <div className="flex gap-1 mb-6">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={18}
            className="fill-[#d4af37] text-[#d4af37]"
          />
        ))}
      </div>

      {/* Review */}
      <p className="text-gray-600 leading-relaxed mb-8">
        “{item.review}”
      </p>

      {/* User */}
      <div className="flex items-center gap-4">

        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 rounded-full object-cover"
        />

        <div>
          <h3 className="text-xl font-semibold text-[#3d2c2e]">
            {item.name}
          </h3>

          <p className="text-sm text-gray-500">
            {item.role}
          </p>
        </div>

      </div>

    </div>
  );
};

export default TestimonialCard;