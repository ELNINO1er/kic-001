import Hero from "@/components/home/Hero";
import FeaturesBar from "@/components/home/FeaturesBar";
import Categories from "@/components/home/Categories";
import NewArrivals from "@/components/home/NewArrivals";
import PromoBanners from "@/components/home/PromoBanners";
import BestSellers from "@/components/home/BestSellers";
import Story from "@/components/home/Story";
import Clients from "@/components/home/Clients";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesBar />
      <Categories />
      <NewArrivals />
      <PromoBanners />
      <BestSellers />
      <Story />
      <Clients />
      <CTA />
    </>
  );
}
