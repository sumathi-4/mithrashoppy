import Container from "../ui/Container";
import CelebrityCard from "./CelebrityCard";
import { celebrities } from "../../data/celebrities";

const CelebrityCollection = () => {
  return (
    <section className="py-24 bg-white">

      <Container>

        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">

          <div>
            <p className="uppercase tracking-[4px] text-sm text-[#b76e79] mb-3">
              Celebrity Collection
            </p>

            <h2 className="text-5xl lg:text-6xl leading-tight font-semibold text-[#3d2c2e]">
              Inspired By Modern Luxury Fashion
            </h2>
          </div>

          <p className="text-gray-500 max-w-xl leading-relaxed">
            Discover boutique fashion inspired by
            celebrity trends, premium elegance and
            timeless modern styling collections.
          </p>

        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-8">

          {celebrities.map((item) => (
            <CelebrityCard
              key={item.id}
              item={item}
            />
          ))}

        </div>

      </Container>

    </section>
  );
};

export default CelebrityCollection;