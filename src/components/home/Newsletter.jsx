import Container from "../ui/Container";
import Button from "../ui/Button";

const Newsletter = () => {
  return (
    <section className="py-24 bg-[#b76e79]">

      <Container>

        <div className="max-w-4xl mx-auto text-center text-white">

          <p className="uppercase tracking-[4px] text-sm mb-4 text-[#f8dede]">
            Stay Updated
          </p>

          <h2 className="text-5xl lg:text-6xl font-semibold mb-6">
            Subscribe To Our Newsletter
          </h2>

          <p className="text-white/80 text-lg leading-relaxed mb-10">
            Get updates about premium collections,
            fashion trends, boutique offers and
            exclusive seasonal discounts.
          </p>

          {/* Input */}
          <div className="bg-white rounded-full p-2 flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">

            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-full outline-none text-[#3d2c2e]"
            />

            <Button className="bg-[#3d2c2e] hover:bg-black rounded-full">
              Subscribe
            </Button>

          </div>

        </div>

      </Container>

    </section>
  );
};

export default Newsletter;