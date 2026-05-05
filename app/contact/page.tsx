import ContactForm from "@/components/ContactForm";
import DonationSection from "@/components/DonationSection";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Office",
    lines: ["22nd Floor, Strata 2000 Building", "Ortigas Center, Pasig City"],
  },
  {
    icon: Phone,
    title: "Phone Numbers",
    lines: ["86383469", "86612858"],
  },
  {
    icon: Mail,
    title: "Email Address",
    lines: ["icareph@gmail.com"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: ["Monday – Friday", "8:00 AM – 5:00 PM"],
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-amber-400 font-medium text-xs tracking-widest uppercase mb-3">
              Reach Out
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Contact Us
            </h1>
            <p className="text-blue-200 text-xl leading-relaxed">
              Whether you want to volunteer, donate, or simply learn more about
              our work — we&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {contactInfo.map(({ icon: Icon, title, lines }) => (
              <div
                key={title}
                className="bg-blue-50 rounded-2xl p-6 text-center border border-blue-100"
              >
                <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-blue-900 mb-2 text-sm">
                  {title}
                </h3>
                {lines.map((line) => (
                  <p key={line} className="text-gray-600 text-sm">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h2
                className="text-2xl font-bold text-blue-900 mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Send Us a Message
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                Fill out the form below and we&apos;ll get back to you within
                1–2 business days.
              </p>
              <ContactForm />
            </div>

            {/* Map + Info */}
            <div className="flex flex-col gap-4">
              <h2
                className="text-2xl font-bold text-blue-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Find Us
              </h2>
              <div className="flex-1 min-h-64 bg-blue-50 rounded-2xl flex flex-col items-center justify-center border-2 border-blue-100 p-8 text-center">
                <MapPin className="w-16 h-16 text-blue-200 mb-4" />
                <p className="font-bold text-blue-700 text-lg">
                  Strata 2000 Building
                </p>
                <p className="text-blue-500 text-sm">
                  22nd Floor, Ortigas Center
                </p>
                <p className="text-blue-500 text-sm mb-4">
                  Pasig City, Metro Manila
                </p>
                <a
                  href="https://maps.google.com/?q=Strata+2000+Building+Ortigas+Center+Pasig+City"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm bg-blue-900 text-white px-5 py-2 rounded-full hover:bg-blue-800 transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                <p className="text-amber-800 font-semibold text-sm mb-1">
                  Planning a Visit?
                </p>
                <p className="text-amber-700 text-sm leading-relaxed">
                  Please call ahead to schedule an appointment. Our staff is
                  happy to assist with inquiries about volunteering, programs,
                  or donations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <DonationSection />
    </>
  );
}
