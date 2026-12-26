import { servicesHeading, servicesIntro } from "@/lib/data";
import { Container } from "../shared/container";
import { SectionHeading } from "./section-heading";
import { ServiceSteps } from "./service-steps";

export function ServicesPreview() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          title={servicesHeading}
          intro={servicesIntro}
          link={{ href: "/services", label: "All services" }}
        />
        <ServiceSteps />
      </Container>
    </section>
  );
}
