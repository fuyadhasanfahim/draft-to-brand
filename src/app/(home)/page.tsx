import { Hero } from "@/components/home/hero";
import { Clients } from "@/components/home/clients";
import { DraftSlider } from "@/components/home/draft-slider";
import { WorkPreview } from "@/components/home/work-preview";
import { ServicesPreview } from "@/components/home/services-preview";
import { Process } from "@/components/home/process";
import { Promises } from "@/components/home/promises";
import { Testimonials } from "@/components/home/testimonials";
import { HomeCta } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <DraftSlider />
      <WorkPreview />
      <ServicesPreview />
      <Process />
      <Promises />
      <Testimonials />
      <HomeCta />
    </>
  );
}
