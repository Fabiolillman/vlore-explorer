import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-20 lg:py-28 bg-sand"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block mb-3 text-secondary font-semibold text-sm uppercase tracking-wider">
            Real Travellers, Real Stories
          </span>
          <h2
            id="reviews-heading"
            className="text-4xl lg:text-5xl font-bold text-dark mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What Our Guests Say
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Don&apos;t take our word for it — here&apos;s what travellers from across Europe say
            about their Vlore Explorer experience.
          </p>
        </div>

        <ul
          className="grid gap-8 md:grid-cols-3"
          role="list"
          aria-label="Customer reviews"
        >
          {TESTIMONIALS.map((t) => (
            <li key={t.name}>
              <article
                className="h-full bg-white rounded-2xl p-8 shadow-md border border-gray-100 card-lift flex flex-col"
                aria-label={`Review by ${t.name} from ${t.location}`}
              >
                {/* Quote icon */}
                <Quote
                  className="w-10 h-10 text-primary/15 mb-4 flex-shrink-0"
                  aria-hidden="true"
                />

                {/* Stars */}
                <div
                  className="flex gap-1 mb-4"
                  role="img"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < t.rating ? "text-secondary fill-secondary" : "text-gray-200 fill-gray-200"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Review text */}
                <blockquote className="text-gray-600 leading-relaxed flex-1 mb-6">
                  <p>&ldquo;{t.text}&rdquo;</p>
                </blockquote>

                {/* Author */}
                <footer className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <span className="text-primary font-bold text-lg">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-dark">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.location}</p>
                  </div>
                </footer>
              </article>
            </li>
          ))}
        </ul>

        {/* Trust bar */}
        <div className="mt-14 flex flex-wrap justify-center gap-8 text-center">
          {[
            { value: "500+", label: "Happy Travellers" },
            { value: "4.9/5", label: "Average Rating" },
            { value: "3+", label: "Years of Experience" },
            { value: "100%", label: "Satisfaction Guarantee" },
          ].map((stat) => (
            <div key={stat.label} className="min-w-[120px]">
              <p
                className="text-4xl font-bold text-primary"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </p>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
