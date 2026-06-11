import Container from "../ui/Container";
import ProductCard from "../product/ProductCard";
import { products } from "../../data/products";

const TrendingProducts = () => {
  return (
    <section className="py-20 bg-[#fffaf8]">

      <Container>

        {/* Heading */}
        <div className="flex items-center justify-between mb-10">

          <div>
            <p className="uppercase tracking-[3px] text-sm text-[#b76e79] mb-2">
              Trending Collection
            </p>

            <h2 className="text-5xl font-semibold text-[#3d2c2e]">
              Trending Products
            </h2>
          </div>

          <button className="border border-[#d9baba] px-6 py-3 rounded-full hover:bg-[#b76e79] hover:text-white transition-all">
            View All
          </button>

        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </Container>

    </section>
  );
};

export default TrendingProducts;