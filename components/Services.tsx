import { Building2, Factory, Home, Building } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "./ui/card";

const services = [
  {
    icon: Building2,
    title: "Commercial Construction",
    description:
      "State-of-the-art commercial buildings tailored to your business needs.",
  },
  {
    icon: Home,
    title: "Residential Projects",
    description:
      "Custom homes and residential developments built with precision.",
  },
  {
    icon: Factory,
    title: "Industrial Construction",
    description:
      "Specialized industrial facilities designed for maximum efficiency.",
  },
  {
    icon: Building,
    title: "Renovation Services",
    description:
      "Modernize and transform your existing spaces with our expertise.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 py-16 bg-background md:py-24"
      aria-labelledby="services-heading"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="services-heading"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Our Services
          </h2>
          <p className="mt-4 text-muted-foreground">
            We offer comprehensive construction solutions tailored to meet your
            specific needs.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-2 transition-colors hover:border-primary hover:shadow-md"
            >
              <CardHeader>
                <service.icon
                  className="h-12 w-12 text-primary"
                  aria-hidden
                />
                <CardTitle className="font-heading">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
