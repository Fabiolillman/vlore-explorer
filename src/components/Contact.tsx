"use client";

import { useState, useId } from "react";
import { Phone, Mail, Instagram, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { CONTACT, SOCIAL, TOURS } from "@/lib/constants";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const nameId   = useId();
  const emailId  = useId();
  const phoneId  = useId();
  const tourId   = useId();
  const dateId   = useId();
  const msgId    = useId();
  const guestsId = useId();

  function validate(form: FormData) {
    const e: Record<string, string> = {};
    if (!form.get("name")?.toString().trim())    e.name    = "Please enter your name.";
    const emailVal = form.get("email")?.toString().trim() ?? "";
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal))
      e.email = "Please enter a valid email address.";
    if (!form.get("message")?.toString().trim()) e.message = "Please tell us what you need.";
    return e;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name:    form.get("name"),
          email:   form.get("email"),
          phone:   form.get("phone"),
          tour:    form.get("tour"),
          date:    form.get("date"),
          guests:  form.get("guests"),
          message: form.get("message"),
        }),
        headers: { "Content-Type": "application/json" },
      });
      setState(res.ok ? "success" : "error");
    } catch {
      setState("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-gray-200 px-4 py-3 text-dark text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition bg-white placeholder:text-gray-400";
  const errorClass = "mt-1 text-sm text-red-600 flex items-center gap-1";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block mb-3 text-secondary font-semibold text-sm uppercase tracking-wider">
            Ready to Explore?
          </span>
          <h2
            id="contact-heading"
            className="text-4xl lg:text-5xl font-bold text-dark mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Book Your Adventure
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Send us a message, call us, or WhatsApp us — we&apos;ll get back to you
            within a few hours to confirm your booking.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ── Contact info panel ── */}
          <div>
            <h3
              className="text-2xl font-bold text-dark mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Get in Touch
            </h3>

            <ul className="flex flex-col gap-6 mb-10" role="list" aria-label="Contact options">
              {/* Phone */}
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-4 group"
                  aria-label={`Call us at ${CONTACT.phone}`}
                >
                  <div
                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors"
                    aria-hidden="true"
                  >
                    <Phone className="w-5 h-5 text-primary group-hover:text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-bold text-dark">Phone</p>
                    <p className="text-primary group-hover:underline">{CONTACT.phone}</p>
                    <p className="text-gray-500 text-sm">Available daily 08:00–20:00</p>
                  </div>
                </a>
              </li>

              {/* WhatsApp */}
              <li>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp.replace(/\s/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                  aria-label="Message us on WhatsApp (opens in a new tab)"
                >
                  <div
                    className="w-12 h-12 rounded-xl bg-[#25d366]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#25d366] transition-colors"
                    aria-hidden="true"
                  >
                    <svg
                      className="w-5 h-5 text-[#25d366] group-hover:text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-dark">WhatsApp</p>
                    <p className="text-[#25d366] group-hover:underline">{CONTACT.phone}</p>
                    <p className="text-gray-500 text-sm">Fastest way to reach us</p>
                  </div>
                </a>
              </li>

              {/* Email */}
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-4 group"
                  aria-label={`Email us at ${CONTACT.email}`}
                >
                  <div
                    className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center flex-shrink-0 group-hover:bg-teal transition-colors"
                    aria-hidden="true"
                  >
                    <Mail className="w-5 h-5 text-teal group-hover:text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-bold text-dark">Email</p>
                    <p className="text-teal group-hover:underline break-all">{CONTACT.email}</p>
                    <p className="text-gray-500 text-sm">We reply within a few hours</p>
                  </div>
                </a>
              </li>

              {/* Instagram */}
              <li>
                <a
                  href={SOCIAL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                  aria-label="Follow us on Instagram (opens in a new tab)"
                >
                  <div
                    className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-pink-500 transition-all"
                    aria-hidden="true"
                  >
                    <Instagram className="w-5 h-5 text-pink-500 group-hover:text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-bold text-dark">Instagram</p>
                    <p className="text-pink-500 group-hover:underline">@vlore_explorer</p>
                    <p className="text-gray-500 text-sm">Daily photos from paradise</p>
                  </div>
                </a>
              </li>

              {/* Location */}
              <li className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <MapPin className="w-5 h-5 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-bold text-dark">Location</p>
                  <p className="text-gray-600">{CONTACT.address}</p>
                  <p className="text-gray-500 text-sm">We pick up from your hotel</p>
                </div>
              </li>
            </ul>
          </div>

          {/* ── Booking form ── */}
          <div className="bg-sand rounded-3xl p-8 lg:p-10">
            {state === "success" ? (
              <div
                className="flex flex-col items-center text-center py-8 gap-4"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="w-16 h-16 text-teal" aria-hidden="true" />
                <h3 className="text-2xl font-bold text-dark" style={{ fontFamily: "var(--font-display)" }}>
                  Message Sent!
                </h3>
                <p className="text-gray-600">
                  Thank you! We&apos;ll get back to you within a few hours to confirm your
                  booking. In the meantime, feel free to WhatsApp us for a faster reply.
                </p>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp.replace(/\s/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 px-6 py-3 rounded-full bg-[#25d366] text-white font-bold hover:opacity-90 transition-opacity"
                >
                  Also Message on WhatsApp
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Tour booking enquiry form"
              >
                <h3
                  className="text-2xl font-bold text-dark mb-6"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Send an Enquiry
                </h3>

                {state === "error" && (
                  <div
                    role="alert"
                    className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-red-700 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    Something went wrong. Please try again or WhatsApp us directly.
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  {/* Name */}
                  <div>
                    <label htmlFor={nameId} className="block text-sm font-semibold text-dark mb-1.5">
                      Your Name <span className="text-red-500" aria-label="required">*</span>
                    </label>
                    <input
                      id={nameId}
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Smith"
                      required
                      aria-required="true"
                      aria-describedby={errors.name ? `${nameId}-err` : undefined}
                      aria-invalid={!!errors.name}
                      className={inputClass}
                    />
                    {errors.name && (
                      <p id={`${nameId}-err`} className={errorClass} role="alert">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor={emailId} className="block text-sm font-semibold text-dark mb-1.5">
                      Email Address <span className="text-red-500" aria-label="required">*</span>
                    </label>
                    <input
                      id={emailId}
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jane@example.com"
                      required
                      aria-required="true"
                      aria-describedby={errors.email ? `${emailId}-err` : undefined}
                      aria-invalid={!!errors.email}
                      className={inputClass}
                    />
                    {errors.email && (
                      <p id={`${emailId}-err`} className={errorClass} role="alert">
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor={phoneId} className="block text-sm font-semibold text-dark mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      id={phoneId}
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+44 7911 123456"
                      className={inputClass}
                    />
                  </div>

                  {/* Guests */}
                  <div>
                    <label htmlFor={guestsId} className="block text-sm font-semibold text-dark mb-1.5">
                      Number of Guests
                    </label>
                    <select id={guestsId} name="guests" className={inputClass} defaultValue="">
                      <option value="" disabled>Select…</option>
                      {["1","2","3–4","5–6","7–10","10+"].map((g) => (
                        <option key={g} value={g}>{g} guest{g === "1" ? "" : "s"}</option>
                      ))}
                    </select>
                  </div>

                  {/* Tour */}
                  <div>
                    <label htmlFor={tourId} className="block text-sm font-semibold text-dark mb-1.5">
                      Tour of Interest
                    </label>
                    <select id={tourId} name="tour" className={inputClass} defaultValue="">
                      <option value="" disabled>Choose a tour…</option>
                      {TOURS.map((t) => (
                        <option key={t.id} value={t.id}>{t.title}</option>
                      ))}
                      <option value="custom">Custom / Private Tour</option>
                    </select>
                  </div>

                  {/* Date */}
                  <div>
                    <label htmlFor={dateId} className="block text-sm font-semibold text-dark mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      id={dateId}
                      name="date"
                      type="date"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label htmlFor={msgId} className="block text-sm font-semibold text-dark mb-1.5">
                    Message <span className="text-red-500" aria-label="required">*</span>
                  </label>
                  <textarea
                    id={msgId}
                    name="message"
                    rows={4}
                    required
                    aria-required="true"
                    aria-describedby={errors.message ? `${msgId}-err` : undefined}
                    aria-invalid={!!errors.message}
                    placeholder="Tell us about your group, any special requirements, or just say hi!"
                    className={`${inputClass} resize-none`}
                  />
                  {errors.message && (
                    <p id={`${msgId}-err`} className={errorClass} role="alert">
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-full bg-primary text-white font-bold text-lg shadow-md hover:bg-primary-dark transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  aria-busy={state === "loading"}
                >
                  {state === "loading" ? (
                    <>
                      <span
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                        aria-hidden="true"
                      />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" aria-hidden="true" />
                      Send Enquiry
                    </>
                  )}
                </button>

                <p className="mt-4 text-center text-sm text-gray-500">
                  Prefer instant replies?{" "}
                  <a
                    href={`https://wa.me/${CONTACT.whatsapp.replace(/\s/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25d366] font-semibold hover:underline"
                    aria-label="Message us on WhatsApp (opens in a new tab)"
                  >
                    WhatsApp us instead
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
