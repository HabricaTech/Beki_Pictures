import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Films } from "@/components/home/Films";
import { WhyBekiPictures } from "@/components/home/WhyBekiPictures";
import { BrandStatement } from "@/components/home/BrandStatement";
import { BookingCTA } from "@/components/home/BookingCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Films />
      <WhyBekiPictures />
      <BrandStatement />
      <BookingCTA />
    </>
  );
}
