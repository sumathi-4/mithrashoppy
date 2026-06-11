import Container from "../ui/Container";
import Button from "../ui/Button";

const PremiumCollection = () => {
  return (
    <section className="py-24 bg-[#fff7f3] overflow-hidden">

      <Container>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Images */}
          <div className="relative">

            {/* Main Image */}
            <div className="rounded-[40px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
                alt="premium"
                className="w-full h-[650px] object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-10 -right-10 bg-white rounded-3xl shadow-xl p-6 w-[240px]">

              <p className="uppercase text-xs tracking-[3px] text-[#b76e79] mb-2">
                Premium
              </p>

              <h3 className="text-2xl font-semibold text-[#3d2c2e] mb-3">
                Luxury Boutique Fashion
              </h3>

              <p className="text-gray-500 text-sm">
                Elegant premium collections designed
                for modern fashion lovers.
              </p>
            </div>

          </div>

          {/* Right Content */}
          <div>

            <p className="uppercase tracking-[4px] text-sm text-[#b76e79] mb-4">
              Premium Collection
            </p>

            <h2 className="text-5xl lg:text-6xl leading-tight font-semibold text-[#3d2c2e] mb-8">
              Elegant Fashion For Every Occasion
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Explore our handpicked premium fashion,
              boutique accessories, luxury gifts and
              celebrity-inspired collections crafted
              with timeless elegance.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10">

              <div>
                <h3 className="text-4xl font-bold text-[#b76e79] mb-2">
                  5K+
                </h3>

                <p className="text-gray-500 text-sm">
                  Happy Customers
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-[#d4af37] mb-2">
                  500+
                </h3>

                <p className="text-gray-500 text-sm">
                  Premium Products
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-[#7a4e56] mb-2">
                  4.9
                </h3>

                <p className="text-gray-500 text-sm">
                  Customer Rating
                </p>
              </div>

            </div>

            <Button className="bg-[#b76e79] hover:bg-[#9d5c67] rounded-full">
              Explore Premium
            </Button>

          </div>

        </div>

      </Container>

    </section>
  );
};

export default PremiumCollection;