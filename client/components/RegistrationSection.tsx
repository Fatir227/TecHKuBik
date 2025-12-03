import { useState } from "react";
import { QrCode, FileText } from "lucide-react";

export default function RegistrationSection() {
  const [registrationImageError, setRegistrationImageError] = useState(false);
  const [paymentImageError, setPaymentImageError] = useState(false);
  return (
    <section
      id="registration"
      className="py-20 bg-gradient-to-br from-blue-50 via-white to-red-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Main Card */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-event-primary-blue">
            <div className="h-2 bg-gradient-to-r from-event-primary-blue via-event-gold to-event-accent-red"></div>

            <div className="p-8 md:p-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">
                  <span className="text-event-primary-blue">Registration</span>
                  <br />
                  <span className="text-event-accent-red">& Payment</span>
                </h2>
                <p className="text-gray-600 text-lg">
                  Simple steps to register your project
                </p>
              </div>

              {/* Registration Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-gradient-to-br from-event-light-bg to-white rounded-xl p-6 border border-event-primary-blue">
                  <p className="text-gray-700 text-sm font-medium mb-2">
                    Last Date to Register
                  </p>
                  <p className="text-3xl font-bold text-event-primary-blue">
                    2nd December 2025
                  </p>
                  <p className="text-gray-500 text-sm mt-2">Don't miss out!</p>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-white rounded-xl p-6 border border-event-accent-red">
                  <p className="text-gray-700 text-sm font-medium mb-2">
                    Registration Fee
                  </p>
                  <p className="text-3xl font-bold text-event-accent-red">
                    ₹500/- per team
                  </p>
                  <p className="text-gray-500 text-sm mt-2">One-time payment</p>
                </div>
              </div>

              {/* QR Codes / Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-gradient-to-br from-event-light-bg to-white rounded-xl p-8 shadow-lg border-2 border-event-primary-blue flex flex-col items-center justify-center gap-6">
                  <h3 className="text-xl font-bold text-event-primary-blue text-center uppercase tracking-wide mb-2">
                    Scan the QR Code for Registration
                  </h3>
                  <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 min-h-[250px] flex items-center justify-center">
                    {!registrationImageError ? (
                      <img
                        src="/qr-code-registration.png"
                        alt="QR Code for Registration"
                        className="w-full max-w-xs h-auto object-contain mx-auto"
                        onError={() => setRegistrationImageError(true)}
                      />
                    ) : (
                      <div className="text-center text-gray-400">
                        <QrCode className="h-24 w-24 mx-auto mb-3 opacity-50" />
                        <p className="text-sm">QR Code for Registration</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-white rounded-xl p-8 shadow-lg border-2 border-event-accent-red flex flex-col items-center justify-center gap-6">
                  <h3 className="text-xl font-bold text-event-accent-red text-center uppercase tracking-wide mb-2">
                    Scan the QR Code for Payment
                  </h3>
                  <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 min-h-[250px] flex items-center justify-center">
                    {!paymentImageError ? (
                      <img
                        src="/qr-code-payment.png"
                        alt="QR Code for Payment"
                        className="w-full max-w-xs h-auto object-contain mx-auto"
                        onError={() => setPaymentImageError(true)}
                      />
                    ) : (
                      <div className="text-center text-gray-400">
                        <QrCode className="h-24 w-24 mx-auto mb-3 opacity-50" />
                        <p className="text-sm">QR Code for Payment</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Rules */}
              <div className="bg-gray-50 rounded-xl p-8 border border-gray-200">
                <h4 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-event-primary-blue" />
                  Important Rules & Guidelines
                </h4>

                <ul className="space-y-4">
                  <li className="flex gap-4 items-start">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-event-primary-blue text-white flex items-center justify-center text-sm font-bold">
                      1
                    </span>
                    <span className="text-gray-700">
                      Students must bring their own laptop and electronic
                      accessories
                    </span>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-event-primary-blue text-white flex items-center justify-center text-sm font-bold">
                      2
                    </span>
                    <span className="text-gray-700">
                      Only working models will be allowed for judging
                    </span>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-event-primary-blue text-white flex items-center justify-center text-sm font-bold">
                      3
                    </span>
                    <span className="text-gray-700">
                      Judges' decision will be final and binding
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
