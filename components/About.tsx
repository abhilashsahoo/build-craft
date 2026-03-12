export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 py-16 bg-background md:py-24"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2
              id="about-heading"
              className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
            >
              25 Years of Excellence in Construction
            </h2>
            <p className="mt-6 text-muted-foreground">
              Since our founding in 1999, BuildCraft has been at the forefront
              of the construction industry, delivering exceptional projects
              that stand the test of time. Our commitment to quality, innovation,
              and customer satisfaction has made us a trusted name in
              construction.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { value: "500+", label: "Projects Completed" },
                { value: "250+", label: "Happy Clients" },
                { value: "100+", label: "Team Members" },
                { value: "25+", label: "Years Experience" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="font-heading text-3xl font-bold text-primary sm:text-4xl">
                    {value}
                  </p>
                  <p className="text-sm text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070"
              alt="BuildCraft construction site and team at work"
              width={2070}
              height={1380}
              className="h-auto w-full rounded-lg object-cover shadow-xl"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -left-6 hidden rounded-lg bg-primary p-6 text-primary-foreground shadow-lg md:block">
              <p className="font-heading text-2xl font-bold">ISO 9001:2015</p>
              <p className="text-sm opacity-90">Certified Company</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
