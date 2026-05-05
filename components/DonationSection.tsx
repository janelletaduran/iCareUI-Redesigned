import { Building2, Smartphone, CreditCard, Heart } from "lucide-react";

export default function DonationSection() {
  return (
    <section id="donate" className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
            <Heart className="w-4 h-4 text-amber-600" />
            <span className="text-amber-700 font-medium text-sm">
              Make a Difference
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Help Give to Those in Need
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your generous donation enables us to continue our mission of
            compassion and service to the community. Every peso counts and every
            gift transforms lives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Bank Deposit */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-blue-100 hover:border-blue-300 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-900">
                  Bank Deposit
                </h3>
                <p className="text-gray-500 text-sm">
                  Philippine National Bank
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
                  Bank
                </p>
                <p className="font-semibold text-blue-900">
                  Philippine National Bank (PNB)
                </p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
                  Branch Address
                </p>
                <p className="font-semibold text-blue-900 text-sm">
                  JM Mendoza Bldg., Lolomboy, Bocaue, Bulacan 3018
                </p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
                  Account Name
                </p>
                <p className="font-semibold text-blue-900 text-sm">
                  iCare Compassion Ministries Foundation, Inc.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
                    Account Number
                  </p>
                  <p className="font-bold text-blue-900 text-base tracking-wider">
                    200670002508
                  </p>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
                    Swift Code
                  </p>
                  <p className="font-bold text-blue-900 text-base">
                    PNBMPHMM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Digital Donations */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-amber-100 hover:border-amber-300 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-900">
                  Digital Donations
                </h3>
                <p className="text-gray-500 text-sm">
                  Fast &amp; convenient transfer
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {/* PayMaya */}
              <div className="text-center">
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-2">
                  <div className="w-full aspect-square bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex flex-col items-center justify-center">
                    <CreditCard className="w-8 h-8 text-white mb-1" />
                    <p className="text-white text-xs font-bold">QR CODE</p>
                    <p className="text-green-100 text-[10px]">Coming Soon</p>
                  </div>
                </div>
                <p className="font-bold text-green-700 text-sm">PayMaya</p>
                <p className="text-gray-400 text-xs">Scan to donate</p>
              </div>
              {/* GCash */}
              <div className="text-center">
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-2">
                  <div className="w-full aspect-square bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex flex-col items-center justify-center">
                    <CreditCard className="w-8 h-8 text-white mb-1" />
                    <p className="text-white text-xs font-bold">QR CODE</p>
                    <p className="text-blue-100 text-[10px]">Coming Soon</p>
                  </div>
                </div>
                <p className="font-bold text-blue-600 text-sm">GCash</p>
                <p className="text-gray-400 text-xs">Scan to donate</p>
              </div>
            </div>
            <p className="text-center text-gray-400 text-xs mt-4 italic">
              Official QR codes will be provided upon request.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-600 text-sm">
            For donation inquiries, email us at{" "}
            <a
              href="mailto:icareph@gmail.com"
              className="text-amber-600 hover:text-amber-700 font-medium underline"
            >
              icareph@gmail.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
