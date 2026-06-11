import Container from "../ui/Container";
import Button from "../ui/Button";

const OfferBanner = () => {
  return (
    <section className="py-24 bg-[#fff8f6] overflow-hidden">

      <Container>

        <div className="relative rounded-[40px] overflow-hidden min-h-[500px]">

          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
            alt="offer"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2c2ed9] via-[#3d2c2e90] to-transparent"></div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">

            <div className="max-w-2xl p-10 lg:p-20 text-white">

              <p className="uppercase tracking-[4px] text-sm text-[#f7d6d6] mb-4">
                Limited Time Offer
              </p>

              <h2 className="text-5xl lg:text-7xl leading-tight font-semibold mb-8">
                Up To 50% OFF Premium Collections
              </h2>

              <p className="text-lg text-white/80 leading-relaxed mb-10">
                Discover boutique fashion, celebrity
                inspired collections and luxury gifts
                curated specially for modern lifestyle shopping.
              </p>

              <div className="flex flex-wrap gap-5">

                <Button className="bg-[#b76e79] hover:bg-[#9d5c67] rounded-full">
                  Shop Sale
                </Button>

                <Button className="bg-white text-[#3d2c2e] hover:bg-[#f4e7e7] rounded-full">
                  Explore Collection
                </Button>

              </div>

            </div>

          </div>

          {/* Floating Discount Card */}
          <div className="absolute bottom-10 right-10 hidden lg:flex items-center justify-center w-40 h-40 rounded-full bg-[#d4af37] text-white shadow-2xl">

            <div className="text-center">
              <h3 className="text-5xl font-bold">
                50%
              </h3>

              <p className="uppercase tracking-[3px] text-sm mt-2">
                OFF
              </p>
            </div>

          </div>

        </div>

      </Container>

    </section>
  );
};

export default OfferBanner;