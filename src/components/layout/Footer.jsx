import Container from "../ui/Container";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#2d1f21] text-white pt-20 pb-10">

      <Container>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div>
            <h2 className="text-4xl font-bold mb-5">
              MithiraShoppy
            </h2>

            <p className="text-white/70 leading-relaxed mb-6">
              Modern boutique ecommerce platform
              for fashion, gifts, accessories and
              premium lifestyle collections.
            </p>

            <div className="flex gap-4">

              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-[#b76e79] transition-all">
                <Facebook size={18} />
              </div>

              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-[#b76e79] transition-all">
                <Instagram size={18} />
              </div>

              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-[#b76e79] transition-all">
                <Twitter size={18} />
              </div>

              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-[#b76e79] transition-all">
                <Youtube size={18} />
              </div>

            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">
              Shop
            </h3>

            <ul className="space-y-3 text-white/70">

              <li>Clothing</li>
              <li>Fancy Items</li>
              <li>Gifts</li>
              <li>Celebrity Collection</li>
              <li>Premium Collection</li>

            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">
              Support
            </h3>

            <ul className="space-y-3 text-white/70">

              <li>Contact Us</li>
              <li>Track Order</li>
              <li>Shipping Policy</li>
              <li>Return Policy</li>
              <li>Privacy Policy</li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">
              Contact
            </h3>

            <ul className="space-y-3 text-white/70">

              <li>Chennai, Tamil Nadu</li>
              <li>support@mithirashoppy.com</li>
              <li>+91 98765 43210</li>
              <li>Mon - Sat / 9AM - 7PM</li>

            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row gap-4 justify-between items-center text-white/60 text-sm">

          <p>
            © 2026 MithiraShoppy. All rights reserved.
          </p>

          <p>
            Designed with elegance & luxury.
          </p>

        </div>

      </Container>

    </footer>
  );
};

export default Footer;