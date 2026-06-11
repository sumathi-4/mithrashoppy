import Container from "../ui/Container";
import Button from "../ui/Button";

const Hero = () => {
  return (
    <section className="py-6 bg-[#fffaf8]">
      <Container>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-6">

          {/* Left Main Banner */}
          <div className="relative bg-[#f5e7e4] rounded-3xl overflow-hidden min-h-[600px] flex items-center">

            {/* Content */}
            <div className="relative z-10 p-10 lg:p-16 max-w-xl">
              <p className="uppercase tracking-[4px] text-sm text-[#7a4e56] mb-4">
                New Collection
              </p>

              <h1 className="text-5xl lg:text-7xl leading-tight font-semibold text-[#3d2c2e] mb-6">
                Summer Fashion Collection
              </h1>

              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Discover the latest trends in clothing,
                accessories, gifts and premium collections.
              </p>

              <Button className="bg-[#b76e79] hover:bg-[#9d5c67] rounded-full">
                Shop Now
              </Button>
            </div>

            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
              alt="fashion"
              className="absolute right-0 top-0 h-full w-full object-cover opacity-90"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#f5e7e4] via-[#f5e7e4c8] to-transparent"></div>
          </div>

          {/* Right Side Cards */}
          <div className="grid gap-6">

            {/* Accessories Card */}
            <div className="bg-[#efd7d7] rounded-3xl p-8 relative overflow-hidden min-h-[287px]">

              <div className="relative z-10 max-w-[220px]">
                <p className="uppercase text-xs tracking-[3px] text-[#7a4e56] mb-3">
                  Accessories & Fancy
                </p>

                <h2 className="text-4xl font-semibold text-[#3d2c2e] mb-5">
                  Style That Makes You Shine
                </h2>

                <Button className="bg-[#b76e79] rounded-full text-sm px-5 py-2">
                  Shop Now
                </Button>
              </div>

              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
                alt="accessories"
                className="absolute right-0 bottom-0 w-52 object-cover"
              />
            </div>

            {/* Gifts Card */}
            <div className="bg-[#f3e7d3] rounded-3xl p-8 relative overflow-hidden min-h-[287px]">

              <div className="relative z-10 max-w-[220px]">
                <p className="uppercase text-xs tracking-[3px] text-[#8a6d2f] mb-3">
                  Gifts Collection
                </p>

                <h2 className="text-4xl font-semibold text-[#3d2c2e] mb-5">
                  Perfect Gifts For Every Occasion
                </h2>

                <Button className="bg-[#d4af37] hover:bg-[#b89328] rounded-full text-sm px-5 py-2">
                  Explore Gifts
                </Button>
              </div>

              <img
                src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0"
                alt="gifts"
                className="absolute right-0 bottom-0 w-52 object-cover"
              />
            </div>

          </div>
        </div>

      </Container>
    </section>
  );
};

export default Hero;