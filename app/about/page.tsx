import Link from "next/link";
import {
  Heart,
  Star,
  ShieldCheck,
  Globe,
  Award,
  Users,
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Passionate Love for God",
    desc: "We are driven by an authentic, fervent love for God that compels us to serve and obey His commandments in all things.",
    bg: "bg-red-50",
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    border: "border-red-100",
  },
  {
    icon: Users,
    title: "Love & Compassion for Others",
    desc: "We extend unconditional love and genuine compassion to every person, regardless of their background or circumstance.",
    bg: "bg-pink-50",
    iconBg: "bg-pink-100",
    iconColor: "text-pink-600",
    border: "border-pink-100",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    desc: "We uphold the highest ethical standards — transparent, accountable, and trustworthy in all our dealings.",
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    border: "border-blue-100",
  },
  {
    icon: Award,
    title: "Faithfulness",
    desc: "We are committed to our mission and those we serve, remaining steadfast through all challenges and seasons.",
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    border: "border-amber-100",
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "We strive to do our best in every program and outreach, honoring God with quality, creativity, and dedication.",
    bg: "bg-purple-50",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    border: "border-purple-100",
  },
];

const stats = [
  { value: "2010", label: "Year Founded" },
  { value: "1,000+", label: "Lives Served" },
  { value: "5", label: "Active Programs" },
  { value: "100+", label: "Volunteers" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-amber-400 font-medium text-xs tracking-widest uppercase mb-3">
              Who We Are
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              About iCare Compassion Ministries Foundation
            </h1>
            <p className="text-blue-200 text-xl leading-relaxed">
              A faith-based non-profit organization committed to transforming
              lives through compassion, service, and the love of God.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-amber-600 font-medium text-xs tracking-widest uppercase mb-3">
                Our Journey
              </p>
              <h2
                className="text-3xl font-bold text-blue-900 mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  iCare Compassion Ministries Foundation, Inc. was born out of a
                  heartfelt desire to respond to the pressing needs of
                  marginalized individuals and communities across the
                  Philippines.
                </p>
                <p>
                  Rooted in faith and driven by the second great commandment —
                  &ldquo;Love your neighbor as yourself&rdquo; — we have been
                  reaching out to those who are forgotten, overlooked, and in
                  desperate need of care and support.
                </p>
                <p>
                  From our early days of small community feeding programs to our
                  current array of comprehensive outreach initiatives, iCare has
                  grown into a trusted institution of compassion, serving
                  thousands of lives across multiple regions.
                </p>
                <p>
                  Our work is not merely humanitarian — it is a calling. We
                  believe that every individual deserves dignity, opportunity,
                  and the hope for a transformed future.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="bg-blue-50 rounded-2xl p-6 text-center hover:bg-blue-100 transition-colors"
                >
                  <p className="text-3xl font-bold text-blue-900 mb-1">
                    {value}
                  </p>
                  <p className="text-gray-500 text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-600 font-medium text-xs tracking-widest uppercase mb-2">
              Our Purpose
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-blue-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Mission &amp; Vision
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-900 rounded-2xl p-10 text-white">
              <Heart className="w-10 h-10 text-amber-400 mb-4" />
              <h2
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Our Mission
              </h2>
              <p className="text-blue-200 leading-relaxed text-lg">
                To respond to the specific needs of identified individuals in
                the community in obedience to God&apos;s second commandment.
              </p>
            </div>
            <div className="bg-amber-50 border-2 border-amber-100 rounded-2xl p-10">
              <Globe className="w-10 h-10 text-blue-900 mb-4" />
              <h2
                className="text-2xl font-bold text-blue-900 mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Our Vision
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                A community transformed from destitution to fullness of life
                through a variety of enrichment programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-600 font-medium text-xs tracking-widest uppercase mb-2">
              Our Foundation
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-blue-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Core Values
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc, bg, iconBg, iconColor, border }) => (
              <div
                key={title}
                className={`${bg} rounded-2xl p-6 border ${border}`}
              >
                <div
                  className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <h3 className="font-bold text-blue-900 text-lg mb-2">
                  {title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2
            className="text-3xl font-bold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Be Part of Our Story
          </h2>
          <p className="text-blue-300 mb-8">
            Join us as a volunteer, partner, or donor and help us continue the
            work of compassion across the Philippines.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-amber-500 hover:bg-amber-400 text-white rounded-full font-semibold transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
