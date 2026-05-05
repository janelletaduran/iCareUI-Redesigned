import HeroSlider from "@/components/HeroSlider";
import DonationSection from "@/components/DonationSection";
import Link from "next/link";
import {
  Heart,
  Star,
  ShieldCheck,
  BookOpen,
  ArrowRight,
  Users,
  Globe,
  Award,
} from "lucide-react";

const coreValues = [
  {
    icon: Heart,
    title: "Passionate Love for God",
    desc: "Driven by an authentic, fervent love for God that compels us to serve and obey His commandments.",
  },
  {
    icon: Users,
    title: "Love & Compassion for Others",
    desc: "Extending unconditional love and genuine compassion to every person, regardless of background.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    desc: "Upholding the highest ethical standards — transparent, accountable, and trustworthy at all times.",
  },
  {
    icon: Award,
    title: "Faithfulness",
    desc: "Committed to our mission and those we serve, remaining steadfast through every season.",
  },
  {
    icon: Star,
    title: "Excellence",
    desc: "Striving to do our best in every program, honoring God with quality, creativity, and dedication.",
  },
];

const programs = [
  { name: "Education", color: "bg-blue-100 text-blue-800", icon: BookOpen },
  { name: "Development & Well Being", color: "bg-green-100 text-green-800", icon: Heart },
  { name: "Disaster Response", color: "bg-red-100 text-red-800", icon: ShieldCheck },
  { name: "Inmates Without Bars", color: "bg-purple-100 text-purple-800", icon: Users },
  { name: "Empowerment", color: "bg-amber-100 text-amber-800", icon: Star },
];

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Stats bar */}
      <section className="bg-blue-900 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4 divide-x divide-blue-700">
            {[
              { value: "1,000+", label: "Lives Touched", icon: Users },
              { value: "5", label: "Core Programs", icon: BookOpen },
              { value: "10+", label: "Years of Service", icon: Globe },
            ].map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center px-4">
                <Icon className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                <p className="text-2xl md:text-3xl font-bold text-white">
                  {value}
                </p>
                <p className="text-blue-300 text-xs md:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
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
              Mission &amp; Vision
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-blue-900 rounded-2xl p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full -translate-y-8 translate-x-8" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-5">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Our Mission
                </h3>
                <p className="text-blue-200 leading-relaxed text-lg">
                  To respond to the specific needs of identified individuals in
                  the community in obedience to God&apos;s second commandment.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-amber-50 border-2 border-amber-100 rounded-2xl p-10 relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-100 rounded-full translate-y-8 -translate-x-8" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center mb-5">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold text-blue-900 mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Our Vision
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  A community transformed from destitution to fullness of life
                  through a variety of enrichment programs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-600 font-medium text-xs tracking-widest uppercase mb-2">
              What Drives Us
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-blue-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Our Core Values
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {coreValues.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-gray-100 hover:border-blue-100 group"
              >
                <div className="w-12 h-12 bg-blue-900 group-hover:bg-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-blue-900 mb-2 text-sm">
                  {title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
            <div>
              <p className="text-amber-600 font-medium text-xs tracking-widest uppercase mb-2">
                What We Do
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold text-blue-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Our Programs
              </h2>
            </div>
            <Link
              href="/programs"
              className="flex items-center gap-2 text-blue-900 hover:text-amber-600 font-medium transition-colors text-sm"
            >
              View All Programs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {programs.map(({ name, color, icon: Icon }) => (
              <Link
                key={name}
                href="/programs"
                className={`${color} rounded-2xl p-6 text-center hover:scale-105 transition-transform group cursor-pointer`}
              >
                <Icon className="w-8 h-8 mx-auto mb-3" />
                <p className="font-semibold text-sm leading-tight">{name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <DonationSection />

      {/* Get Involved CTA */}
      <section className="py-16 bg-blue-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Join Us in Making a Difference
          </h2>
          <p className="text-blue-300 text-lg mb-8 max-w-2xl mx-auto">
            Whether as a volunteer, donor, or partner organization — there&apos;s
            a place for you in our mission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-white rounded-full font-semibold transition-colors shadow-lg"
            >
              Get Involved Today
            </Link>
            <Link
              href="/about"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full font-semibold transition-colors"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
