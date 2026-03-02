import Image from "next/image";
import { Clock, Users, CheckCircle } from "lucide-react";
import { TOURS } from "@/lib/constants";

export default function Tours() {
  return (
    <section
      id="tours"
      aria-labelledby="tours-heading"
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block mb-3 text-secondary font-semibold text-sm uppercase tracking-wider">
            Handcrafted Experiences
          </span>
          <h2
            id="tours-heading"
            className="text-4xl lg:text-5xl font-bold text-dark mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our Most Popular Tours
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Each tour is carefully designed to show you the very best of Vlorë and
            the Albanian Riviera — with local guides who know every hidden gem.
          </p>
        </div>

        {/* Tour cards */}
        <ul
          className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4"
          role="list"
          aria-label="Available tours"
        >
          {TOURS.map((tour) => (
            <li key={tour.id} className="flex">
              <article
                className="card-lift flex flex-col rounded-2xl overflow-hidden shadow-md border border-gray-100 w-full bg-white"
                aria-labelledby={`tour-title-${tour.id}`}
              >
                {/* Image */}
                <div className="relative h-52 flex-shrink-0">
                  <Image
                    src={tour.image}
                    alt={tour.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-secondary text-white text-xs font-bold"
                    aria-label={`Price: ${tour.price}`}
                  >
                    {tour.price}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5">
                  <h3
                    id={`tour-title-${tour.id}`}
                    className="text-xl font-bold text-dark mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {tour.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                    {tour.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-teal" aria-hidden="true" />
                      {tour.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-teal" aria-hidden="true" />
                      Small group
                    </span>
                  </div>

                  {/* Highlights */}
                  <ul
                    className="mb-5 flex flex-col gap-1.5"
                    aria-label={`Highlights of ${tour.title}`}
                  >
                    {tour.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle
                          className="w-4 h-4 text-teal flex-shrink-0"
                          aria-hidden="true"
                        />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="#contact"
                    className="block text-center py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-colors"
                    aria-label={`Book the ${tour.title} tour`}
                  >
                    Book This Tour
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Can&apos;t find what you&apos;re looking for? We also offer custom private tours.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all"
          >
            Ask About Custom Tours
          </a>
        </div>
      </div>
    </section>
  );
}
