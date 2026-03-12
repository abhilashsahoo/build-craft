import { Card, CardContent } from "./ui/card";
import { AspectRatio } from "./ui/aspect-ratio";

const projects = [
  {
    title: "Modern Office Complex",
    location: "Downtown Metro",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
  },
  {
    title: "Luxury Apartments",
    location: "Riverside Heights",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070",
  },
  {
    title: "Shopping Mall",
    location: "City Center",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 py-16 bg-muted/50 md:py-24"
      aria-labelledby="projects-heading"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="projects-heading"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Featured Projects
          </h2>
          <p className="mt-4 text-muted-foreground">
            Explore our portfolio of successful construction projects.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden transition-shadow hover:shadow-lg"
            >
              <AspectRatio ratio={16 / 9}>
                <div className="relative h-full">
                  <img
                    src={project.image}
                    alt={`${project.title} in ${project.location}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="p-4 text-center text-white">
                      <h3 className="font-heading text-xl font-bold">
                        {project.title}
                      </h3>
                      <p className="text-white/80">{project.location}</p>
                    </div>
                  </div>
                </div>
              </AspectRatio>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
