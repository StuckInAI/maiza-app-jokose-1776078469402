import Navbar from '@/components/Navbar';
import HeroBanner from '@/components/HeroBanner';
import TopRestaurants from '@/components/TopRestaurants';
import DealsSection from '@/components/DealsSection';
import GreatFoodSection from '@/components/GreatFoodSection';
import DinnerSpots from '@/components/DinnerSpots';
import MaizSpotlight from '@/components/MaizSpotlight';
import BrunchSpots from '@/components/BrunchSpots';
import RestaurantPlatformBanner from '@/components/RestaurantPlatformBanner';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroBanner />
      <TopRestaurants />
      <DealsSection />
      <GreatFoodSection />
      <DinnerSpots />
      <MaizSpotlight />
      <BrunchSpots />
      <RestaurantPlatformBanner />
      <Footer />
    </main>
  );
}
