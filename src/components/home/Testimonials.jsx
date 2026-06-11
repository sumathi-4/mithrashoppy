import Container from "../ui/Container";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "../../data/testimonials";

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#fffaf8]">

      <Container>

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="uppercase tracking-[4px] text-sm text-[#b76e79] mb-3">
            Customer Reviews
          </p>

          <h2 className="text-5xl lg:text-6xl font-semibold text-[#3d2c2e] mb-5">
            What Our Customers Say
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto">
            Hear from our happy customers who love
            our boutique fashion, premium collections
            and elegant shopping experience.
          </p>

        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-8">

          {testimonials.map((item) => (
            <TestimonialCard
              key={item.id}
              item={item}
            />
          ))}

        </div>

      </Container>

    </section>
  );
};

export default Testimonials;