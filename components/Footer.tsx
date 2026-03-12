import { Building2 } from "lucide-react";

const footerLinks = {
  Services: [
    "Commercial Construction",
    "Residential Projects",
    "Industrial Construction",
    "Renovation Services",
  ],
  Company: ["About Us", "Our Team", "Careers", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <Building2
                className="h-8 w-8 text-primary"
                aria-hidden
              />
              <span className="font-heading text-xl font-bold">
                BuildCraft
              </span>
            </div>
            <p className="mt-4 text-muted-foreground">
              Building excellence through innovation and dedication.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <h3 className="font-heading font-semibold">{title}</h3>
              <ul className="mt-4 space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BuildCraft. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
