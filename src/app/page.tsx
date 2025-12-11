import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import Activities from "@/components/Activities";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <Activities />
      <Stats />
      <Testimonials />
      <CTA />
    </>
  );
}
