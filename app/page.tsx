import Hero from "@/components/Hero";
import QuickActions from "@/components/QuickActions";
import ServicesGrid from "@/components/ServicesGrid";
import WhySeeld from "@/components/WhySeeld";
import CTABanner from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />
      <ServicesGrid />
      <WhySeeld />
      <CTABanner />
    </>
  );
}
