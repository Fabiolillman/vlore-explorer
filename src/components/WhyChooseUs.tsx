import { ThumbsUp, MapPin, Headphones, Award } from "lucide-react";

const REASONS = [
  {
    icon: Award,
    title: "Locally Owned & Operated",
    description:
      "We are from Vlorë. This is our home. That means insider knowledge, genuine care, and no tourist traps — just the real Albania.",
  },
  {
    icon: MapPin,
    title: "Small Groups Only",
    description:
      "We keep all tours small (max 12 people) to ensure a personalised experience and leave no impact on the beautiful nature we explore.",
  },
  {
    icon: Headphones,
    title: "Expert Local Guides",
    description:
      "All guides speak English and are certified. They know every hidden beach, sea cave, and great local restaurant in the region.",
  },
  {
    icon: ThumbsUp,
    title: "Easy Booking",
    description:
      "Book directly with us via WhatsApp, phone, or our contact form. No complicated platforms — just a quick message and you're set.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="py-20 lg:py-28 bg-primary text-white relative overflow-hidden"
    >
      {/* Decorative circles */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-white/5"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block mb-3 text-secondary font-semibold text-sm uppercase tracking-wider">
            The Vlore Explorer Difference
          </span>
          <h2
            id="why-heading"
            className="text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Why Book With Us?
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            We are not just a tour company — we are your Albanian friends, here to
            make sure your visit to Vlorë is truly unforgettable.
          </p>
        </div>

        <ul
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          role="list"
          aria-label="Reasons to book with Vlore Explorer"
        >
          {REASONS.map((r) => {
            const Icon = r.icon;
            return (
              <li
                key={r.title}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
              >
                <div
                  className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-5"
                  aria-hidden="true"
                >
                  <Icon className="w-8 h-8 text-secondary" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-display)" }}>
                  {r.title}
                </h3>
                <p className="text-white/75 text-sm leading-relaxed">{r.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
