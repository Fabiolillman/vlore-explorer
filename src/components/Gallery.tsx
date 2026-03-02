import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block mb-3 text-secondary font-semibold text-sm uppercase tracking-wider">
            See It for Yourself
          </span>
          <h2
            id="gallery-heading"
            className="text-4xl lg:text-5xl font-bold text-dark mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Life on the Albanian Riviera
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            A glimpse of the breathtaking landscapes, turquoise waters, and unforgettable
            moments that await you in Vlorë.
          </p>
        </div>

        {/* Gallery grid */}
        <ul
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
          role="list"
          aria-label="Photo gallery of Vlorë and the Albanian Riviera"
        >
          {GALLERY_IMAGES.map((img, i) => (
            <li
              key={img.src}
              className={`relative rounded-2xl overflow-hidden shadow-md card-lift ${
                i === 0 ? "col-span-2 md:col-span-1 md:row-span-2" : ""
              }`}
              style={{ minHeight: i === 0 ? "380px" : "220px" }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
              {/* subtle overlay on hover */}
              <div
                className="absolute inset-0 bg-primary/0 hover:bg-primary/20 transition-colors duration-300"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>

        {/* Instagram CTA */}
        <div className="mt-10 text-center">
          <p className="text-gray-500 mb-4">
            Follow us on Instagram for daily photos from paradise 🌊
          </p>
          <a
            href="https://instagram.com/vlore_explorer"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-bold shadow-lg hover:opacity-90 transition-opacity"
            aria-label="Follow Vlore Explorer on Instagram (opens in a new tab)"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            @vlore_explorer
          </a>
        </div>
      </div>
    </section>
  );
}
