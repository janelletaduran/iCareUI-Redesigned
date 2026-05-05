import Link from "next/link";
import {
  BookOpen,
  Heart,
  Shield,
  Users,
  Star,
  ArrowRight,
  Check,
} from "lucide-react";

const programs = [
  {
    id: 1,
    title: "Education",
    icon: BookOpen,
    color: "bg-blue-600",
    lightBg: "bg-blue-50",
    textColor: "text-blue-700",
    border: "border-blue-200",
    description:
      "We believe education is the cornerstone of transformation. Our education programs provide scholarships, tutoring, school supplies, and mentorship to underprivileged children and youth — giving them the tools to build a better future.",
    highlights: [
      "Scholarship grants for deserving students",
      "School supplies and materials distribution",
      "Tutoring and academic support sessions",
      "Youth mentorship and guidance programs",
    ],
  },
  {
    id: 2,
    title: "Development & Well Being",
    icon: Heart,
    color: "bg-green-600",
    lightBg: "bg-green-50",
    textColor: "text-green-700",
    border: "border-green-200",
    description:
      "Our holistic development programs address the physical, emotional, and spiritual needs of individuals and families. Through integrated support services, we help people achieve true fullness of life — in body, mind, and spirit.",
    highlights: [
      "Psychosocial support and counseling",
      "Spiritual formation and discipleship",
      "Family counseling and parenting guidance",
      "Health and wellness awareness initiatives",
    ],
  },
  {
    id: 3,
    title: "Disaster Response & Relief Operation",
    icon: Shield,
    color: "bg-red-600",
    lightBg: "bg-red-50",
    textColor: "text-red-700",
    border: "border-red-200",
    description:
      "When disaster strikes, we mobilize swiftly to bring emergency relief, food assistance, medical care, and rehabilitation support to affected communities across the Philippines. No one should face catastrophe alone.",
    highlights: [
      "Emergency food packs and essential supplies",
      "Medical mission and health response teams",
      "Community rehabilitation and rebuilding support",
      "Trauma counseling and crisis care",
    ],
  },
  {
    id: 4,
    title: "Inmates Without Bars",
    icon: Users,
    color: "bg-purple-600",
    lightBg: "bg-purple-50",
    textColor: "text-purple-700",
    border: "border-purple-200",
    description:
      "We believe in second chances and the power of redemption. Our prison outreach program brings spiritual formation, livelihood training, and genuine hope to incarcerated individuals and their families — because freedom begins within.",
    highlights: [
      "Spiritual formation inside detention facilities",
      "Livelihood skills and vocational training",
      "Family reconnection and support programs",
      "Reintegration assistance for released inmates",
    ],
  },
  {
    id: 5,
    title: "Empowerment",
    icon: Star,
    color: "bg-amber-500",
    lightBg: "bg-amber-50",
    textColor: "text-amber-700",
    border: "border-amber-200",
    description:
      "Through livelihood programs, skills training, and microenterprise support, we help marginalized communities rise above poverty and achieve lasting economic independence. True empowerment is about dignity and self-reliance.",
    highlights: [
      "Livelihood skills and entrepreneurship training",
      "Microenterprise starter kits and capital support",
      "Business mentorship and cooperative coaching",
      "Community livelihood cooperative formation",
    ],
  },
];

export default function ProgramsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-amber-400 font-medium text-xs tracking-widest uppercase mb-3">
              What We Do
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Our Programs
            </h1>
            <p className="text-blue-200 text-xl leading-relaxed">
              Five comprehensive programs designed to address the diverse needs
              of communities and individuals across the Philippines.
            </p>
          </div>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <div
                  key={program.id}
                  className={`${program.lightBg} rounded-2xl p-8 border ${program.border} flex flex-col md:flex-row gap-8 items-start`}
                >
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div
                        className={`w-20 h-20 ${program.color} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <span
                        className={`absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold ${program.textColor} border-2 ${program.border}`}
                      >
                        {index + 1}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h2
                      className={`text-2xl font-bold ${program.textColor} mb-3`}
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {program.title}
                    </h2>
                    <p className="text-gray-600 mb-5 leading-relaxed">
                      {program.description}
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                      {program.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <Check
                            className={`w-4 h-4 ${program.textColor} mt-0.5 shrink-0`}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className={`inline-flex items-center gap-2 px-5 py-2 ${program.color} text-white rounded-full text-sm font-medium hover:opacity-90 transition-opacity`}
                    >
                      Learn More / Get Involved{" "}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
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
            Support Our Programs
          </h2>
          <p className="text-blue-300 mb-8">
            Your donation and volunteering help us expand our reach and deepen
            our impact in communities across the Philippines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#donate"
              className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-white rounded-full font-semibold transition-colors"
            >
              Donate Now
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full font-semibold transition-colors"
            >
              Volunteer With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
