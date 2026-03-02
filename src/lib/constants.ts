// ============================================================
//  EASY CONFIGURATION — Update your info here!
//  Everything in this file controls what shows on your website.
// ============================================================

export const SITE = {
  name: "Vlore Explorer",
  tagline: "Discover the Hidden Gem of the Albanian Riviera",
  description:
    "Unforgettable tours, boat trips, and guided experiences in Vlorë, Albania. Your adventure on the Albanian Riviera starts here.",
  url: "https://vlore-explorer.com", // Change to your real domain once you have one
};

export const CONTACT = {
  phone: "+355 69 XXX XXXX",       // ← Replace with your phone number
  whatsapp: "355 69 XXX XXXX",     // ← Same number, no + sign, no spaces (e.g. "35569123456")
  email: "info@vlore-explorer.com", // ← Replace with your email
  address: "Vlorë, Albania",
};

export const SOCIAL = {
  instagram: "https://instagram.com/vlore_explorer", // ← Replace with your Instagram URL
  facebook: "",   // ← Add your Facebook URL or leave empty ""
  tiktok: "",     // ← Add your TikTok URL or leave empty ""
};

export const TOURS = [
  {
    id: "riviera-boat",
    title: "Albanian Riviera Boat Tour",
    description:
      "Sail along the stunning Albanian Riviera, stopping at hidden beaches and crystal-clear coves. Snorkeling gear included.",
    duration: "Full Day (8 hrs)",
    price: "From €45/person",
    highlights: ["Hidden beaches", "Snorkeling", "Local lunch"],
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&fit=crop",
    imageAlt: "Boat sailing on the clear blue waters of the Albanian Riviera near Vlorë",
  },
  {
    id: "sazan-island",
    title: "Sazan Island & Karaburun",
    description:
      "Explore the wild, uninhabited Sazan Island and the Karaburun Peninsula — a protected marine park teeming with sea life.",
    duration: "Full Day (9 hrs)",
    price: "From €55/person",
    highlights: ["Marine reserve", "Sea caves", "Dolphin spotting"],
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=800&fit=crop",
    imageAlt: "Dramatic sea caves and turquoise water at Karaburun Peninsula, Albania",
  },
  {
    id: "old-city-tour",
    title: "Vlorë History & Culture Walk",
    description:
      "Walk through Vlorë's rich history — from the Independence Monument to the Muradie Mosque and the vibrant city center.",
    duration: "Half Day (4 hrs)",
    price: "From €20/person",
    highlights: ["Independence Monument", "Local cuisine tasting", "Expert guide"],
    image: "https://images.unsplash.com/photo-1555993539-1732b0258235?q=80&w=800&fit=crop",
    imageAlt: "Historic streets and architecture of Vlorë city center, Albania",
  },
  {
    id: "sunset-cruise",
    title: "Sunset Cocktail Cruise",
    description:
      "End your day in style with a relaxing sunset cruise along the coast, with welcome drinks and the most beautiful light show nature offers.",
    duration: "Evening (3 hrs)",
    price: "From €35/person",
    highlights: ["Sunset views", "Welcome drink", "Small group"],
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&fit=crop",
    imageAlt: "Golden sunset over the Mediterranean sea near Vlorë, Albania",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah M.",
    location: "London, UK",
    rating: 5,
    text: "The boat tour to Sazan Island was the highlight of our entire trip to Albania! The guides were incredibly knowledgeable and friendly. The water is crystal clear — we saw fish and even dolphins!",
  },
  {
    name: "Marco B.",
    location: "Milan, Italy",
    rating: 5,
    text: "We booked the sunset cruise and it was absolutely magical. Small group, great service, and the views of the Albanian coast are breathtaking. Highly recommend to anyone visiting Vlorë.",
  },
  {
    name: "Julia K.",
    location: "Berlin, Germany",
    rating: 5,
    text: "As solo travelers, we felt completely safe and well looked-after. The Riviera boat tour was perfect — discovered so many hidden beaches we'd never find on our own. Will definitely book again!",
  },
];

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&fit=crop",
    alt: "Golden sandy beach with crystal clear water on the Albanian Riviera",
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&fit=crop",
    alt: "Boat tour on the turquoise sea near Vlorë, Albania",
  },
  {
    src: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=800&fit=crop",
    alt: "Sea caves and rocky cliffs at Karaburun Peninsula",
  },
  {
    src: "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=800&fit=crop",
    alt: "Clear blue Mediterranean water perfect for snorkeling near Vlorë",
  },
  {
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&fit=crop",
    alt: "Breathtaking mountain and coastline views along the Albanian Riviera",
  },
  {
    src: "https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=800&fit=crop",
    alt: "Stunning coastal cliffs and deep blue sea near Vlorë",
  },
];

export const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&fit=crop",
    alt: "Pristine sandy beach with crystal-clear turquoise water on the Albanian Riviera",
    headline: "Discover the Albanian Riviera",
    subheadline: "Untouched beaches, sea caves & unforgettable adventures await you in Vlorë",
  },
  {
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1920&fit=crop",
    alt: "Turquoise sea and coastline viewed from a boat near Vlorë, Albania",
    headline: "Sail the Adriatic & Ionian Seas",
    subheadline: "Explore hidden coves, swim in blue lagoons & spot dolphins on our guided boat tours",
  },
  {
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&fit=crop",
    alt: "Dramatic Albanian Riviera coastline with mountains meeting the Mediterranean sea",
    headline: "Europe's Last Secret Paradise",
    subheadline: "Where the mountains meet the sea — experience authentic Albanian hospitality",
  },
];
