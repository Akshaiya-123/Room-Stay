import { HeroSection } from "@/components/home/HeroSection";
import { QuickBookingSearch } from "@/components/home/QuickBookingSearch";
import { BrandIntroduction } from "@/components/home/BrandIntroduction";
import { AccommodationSection } from "@/components/home/AccommodationSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { MunnarExperiences } from "@/components/home/MunnarExperiences";
import { Gallery } from "@/components/home/Gallery";
import { LocationSection } from "@/components/home/LocationSection";
import { FinalBookingCTA } from "@/components/home/FinalBookingCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickBookingSearch />
      <BrandIntroduction />
      <AccommodationSection />
      <WhyChooseSection />
      <MunnarExperiences />
      <Gallery />
      <LocationSection />
      <FinalBookingCTA />
    </>
  );
}
