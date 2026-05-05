import Link from "next/link";
import { Heart, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-bold text-base">iCare Compassion</p>
                <p className="text-amber-400 text-xs">
                  Ministries Foundation, Inc.
                </p>
              </div>
            </div>
            <p className="text-blue-300 text-sm leading-relaxed">
              Responding to the specific needs of identified individuals in the
              community in obedience to God&apos;s second commandment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-amber-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/programs", label: "The Program" },
                { href: "/gallery", label: "Gallery" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-300 hover:text-amber-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-amber-400 mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <p className="text-blue-300 text-sm">
                  22nd Floor, Strata 2000 Building
                  <br />
                  Ortigas Center, Pasig City
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <p className="text-blue-300 text-sm">86383469 | 86612858</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a
                  href="mailto:icareph@gmail.com"
                  className="text-blue-300 hover:text-amber-400 text-sm transition-colors"
                >
                  icareph@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-6 text-center">
          <p className="text-blue-400 text-sm">
            © {new Date().getFullYear()} iCare Compassion Ministries Foundation,
            Inc. All rights reserved.
          </p>
          <p className="text-blue-600 text-xs mt-1">
            Made with love for the community.
          </p>
        </div>
      </div>
    </footer>
  );
}
