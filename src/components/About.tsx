import Image from "next/image";
import { Anchor, Sun, Shield, Star } from "lucide-react";

const FEATURES = [
  {
    icon: Anchor,
    title: "Pristine Waters",
    description:
      "The Albanian Riviera boasts some of the clearest, most untouched waters in the entire Mediterranean — rivalling the Greek islands.",
  },
  {
    icon: Sun,
    title: "300+ Sunny Days",
    description:
      "Vlorë enjoys a warm Mediterranean climate with over 300 days of sunshine per year — perfect for outdoor adventures from April to October.",
  },
  {
    icon: Shield,
    title: "Safe & Welcoming",
    description:
      "Albania is one of Europe's safest and most welcoming destinations. Locals are famous for their hospitality — you'll feel at home immediately.",
  },
  {
    icon: Star,
    title: "Undiscovered Beauty",
    description:
      "While the world flocks to Santorini, Vlorë remains a hidden gem — stunning scenery, authentic food, and far fewer crowds.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 lg:py-28 bg-sand"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&fit=crop"
                  alt="Beautiful sandy beach on the Albanian Riviera in bright sunshine"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg mt-8">
                <Image
                  src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&fit=crop"
                  alt="Crystal clear turquoise water viewed from above near Vlorë, Albania"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
            {/* Stats badge */}
            <div
              className="absolute -bottom-6 -right-4 bg-primary text-white rounded-2xl p-5 shadow-xl"
              aria-label="500 plus happy travellers"
            >
              <p className="text-4xl font-bold">500+</p>
              <p className="text-sm text-white/80 mt-0.5">Happy Travellers</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="inline-block mb-3 text-secondary font-semibold text-sm uppercase tracking-wider">
              Why Choose Vlorë?
            </span>
            <h2
              id="about-heading"
              className="text-4xl lg:text-5xl font-bold text-dark mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Europe&apos;s Last Secret Paradise
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Tucked between the Adriatic and Ionian seas, Vlorë is where Albania&apos;s
              mountains dramatically meet the coast. It&apos;s a place of extraordinary
              natural beauty, rich history, and genuine warmth — and we&apos;re here to
              help you experience every bit of it.
            </p>

            <ul className="grid sm:grid-cols-2 gap-6" role="list" aria-label="Reasons to visit Vlorë">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <li key={f.title} className="flex gap-4">
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark mb-1">{f.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <a
              href="#contact"
              className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-secondary text-white font-bold hover:bg-secondary-dark transition-all hover:scale-105 active:scale-100"
            >
              Start Planning Your Trip
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
