import Container from "../ui/Container";
import { categories } from "../../data/categories";
import CategoryCard from "./CategoryCard";

const MainCategories = () => {
  return (
    <section className="py-20 bg-white">

      <Container>

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="uppercase tracking-[4px] text-sm text-[#b76e79] mb-3">
            Shop By Category
          </p>

          <h2 className="text-5xl font-semibold text-[#3d2c2e] mb-4">
            Discover Our Collections
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore premium fashion, accessories,
            gifts and celebrity-inspired collections
            crafted for every occasion.
          </p>

        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}

        </div>

      </Container>

    </section>
  );
};

export default MainCategories;