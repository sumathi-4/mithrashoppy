import MainLayout from "../components/layout/MainLayout";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import MainCategories from "../components/home/MainCategories";
import TrendingProducts from "../components/home/TrendingProducts";
import PremiumCollection from "../components/home/PremiumCollection";
import CelebrityCollection from "../components/home/CelebrityCollection";
import OfferBanner from "../components/home/OfferBanner";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";
const Home = () => {
  return (
    <MainLayout>
      <Navbar />
      <Hero />
      <Features />
      <MainCategories />
      <TrendingProducts />
      <PremiumCollection />
      <CelebrityCollection />
      <OfferBanner />
      <Testimonials />
       <Newsletter />
    </MainLayout>
  );
};

export default Home;