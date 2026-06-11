import Container from "../ui/Container";
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  Gem,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On all orders above ₹999",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "100% safe payment",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30 days return policy",
  },
  {
    icon: Gem,
    title: "Premium Quality",
    description: "Best products",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "We are here to help",
  },
];

const Features = () => {
  return (
    <section className="py-10 bg-white border-y border-[#f3e6e6]">
      <Container>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#fff4f4] flex items-center justify-center text-[#b76e79]">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#3d2c2e]">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>

      </Container>
    </section>
  );
};

export default Features;