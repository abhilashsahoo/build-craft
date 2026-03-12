import Link from "next/link";
import { Button } from "./ui/button";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center"
      aria-label="Hero"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 pt-24 sm:px-6 sm:pt-28 md:pt-32">
        <div className="max-w-3xl">
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl md:leading-tight">
            Building Tomorrow&apos;s World Today
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/90 sm:text-xl md:mt-8">
            With over 25 years of experience, we bring your construction visions
            to life with precision, innovation, and excellence.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-6">
            <Button
              asChild
              size="lg"
              className="cursor-pointer text-base font-medium shadow-lg transition-colors hover:opacity-95 focus-visible:ring-2 sm:text-lg"
            >
              <Link href="#projects">Our Projects</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="cursor-pointer border-2 border-white/80 bg-transparent text-base font-medium text-white hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white sm:text-lg"
            >
              <Link href="#about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
