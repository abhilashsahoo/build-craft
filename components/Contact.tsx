"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => setIsSubmitting(false), 1000);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-16 bg-muted/50 md:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="contact-heading"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Contact Us
          </h2>
          <p className="mt-4 text-muted-foreground">
            Get in touch with us for your construction needs.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="font-heading text-2xl font-semibold">
              Get in Touch
            </h3>
            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-4">
                <MapPin
                  className="mt-1 h-6 w-6 shrink-0 text-primary"
                  aria-hidden
                />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-muted-foreground">
                    123 Construction Ave, Building District, City 12345
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone
                  className="mt-1 h-6 w-6 shrink-0 text-primary"
                  aria-hidden
                />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail
                  className="mt-1 h-6 w-6 shrink-0 text-primary"
                  aria-hidden
                />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-muted-foreground">info@buildcraft.com</p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Your Name</Label>
                <Input
                  id="contact-name"
                  name="name"
                  placeholder="Your Name"
                  required
                  aria-required="true"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Your Email</Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  required
                  aria-required="true"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-subject">Subject</Label>
              <Input
                id="contact-subject"
                name="subject"
                placeholder="Subject"
                required
                aria-required="true"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-message">Your Message</Label>
              <Textarea
                id="contact-message"
                name="message"
                placeholder="Your Message"
                className="min-h-[150px]"
                required
                aria-required="true"
              />
            </div>
            <Button
              type="submit"
              className="w-full cursor-pointer sm:w-auto"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending…" : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
