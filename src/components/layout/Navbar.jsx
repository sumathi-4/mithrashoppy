import Container from "../ui/Container";
import {
  Heart,
  ShoppingBag,
  User,
  Search,
} from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-white border-b border-[#f1e4e4] sticky top-0 z-50">
      
      {/* Top Bar */}
      <div className="bg-[#b76e79] text-white text-sm py-2">
        <Container className="flex justify-between items-center">
          <p>FREE SHIPPING on all orders above ₹999</p>

          <div className="hidden md:flex gap-6">
            <span>Track Order</span>
            <span>Help & Support</span>
            <span>Store Locator</span>
          </div>
        </Container>
      </div>

      {/* Main Navbar */}
      <Container className="flex items-center justify-between py-5">
        
        {/* Logo */}
        <div>
          <h1 className="text-4xl font-bold text-[#7a4e56]">
            MithiraShoppy
          </h1>

          <p className="text-sm text-gray-500">
            Style for Every Moment
          </p>
        </div>

        {/* Search */}
        <div className="hidden lg:flex items-center bg-[#fff7f7] border border-[#ecdede] rounded-full px-4 py-3 w-[420px]">
          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search for products..."
            className="bg-transparent outline-none px-3 w-full text-sm"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <Heart className="cursor-pointer" />
          <User className="cursor-pointer" />
          <ShoppingBag className="cursor-pointer" />
        </div>
      </Container>

      {/* Menu */}
      <div className="border-t border-[#f3e4e4]">
        <Container className="flex gap-10 py-4 text-sm font-medium text-[#5b4346] overflow-x-auto">
          <p className="cursor-pointer">Clothing</p>
          <p className="cursor-pointer">Fancy Items</p>
          <p className="cursor-pointer">Gifts</p>
          <p className="cursor-pointer">Celebrity Collection</p>
          <p className="cursor-pointer">New Arrivals</p>
          <p className="cursor-pointer">Premium</p>
          <p className="cursor-pointer">Offers</p>
        </Container>
      </div>
    </header>
  );
};

export default Navbar;