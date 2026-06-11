const CategoryCard = ({ category }) => {
  return (
    <div className="group relative rounded-3xl overflow-hidden min-h-[420px] cursor-pointer">

      {/* Image */}
      <img
        src={category.image}
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-8 text-white">

        <p className="uppercase tracking-[3px] text-sm mb-3 text-[#f5d7d7]">
          Explore Collection
        </p>

        <h3 className="text-4xl font-semibold mb-4">
          {category.name}
        </h3>

        <p className="text-white/80 mb-6">
          {category.description}
        </p>

        <button className="w-fit px-6 py-3 rounded-full bg-white text-[#3d2c2e] hover:bg-[#b76e79] hover:text-white transition-all duration-300">
          Explore Now
        </button>

      </div>
    </div>
  );
};

export default CategoryCard;