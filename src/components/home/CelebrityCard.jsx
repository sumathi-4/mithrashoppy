const CelebrityCard = ({ item }) => {
  return (
    <div className="group relative rounded-[35px] overflow-hidden min-h-[500px] cursor-pointer">

      {/* Image */}
      <img
        src={item.image}
        alt={item.name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-8 text-white">

        <p className="uppercase tracking-[3px] text-sm text-[#f0d8d8] mb-3">
          {item.role}
        </p>

        <h3 className="text-4xl font-semibold mb-5">
          {item.name}
        </h3>

        <button className="w-fit px-6 py-3 rounded-full bg-white text-[#3d2c2e] hover:bg-[#b76e79] hover:text-white transition-all">
          Explore Style
        </button>

      </div>
    </div>
  );
};

export default CelebrityCard;