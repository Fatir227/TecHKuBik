import { MapPin, Navigation } from "lucide-react";

export default function VenueSection() {
  return (
    <section
      id="venue"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-event-primary-blue">Event</span>
            <br />
            <span className="text-event-accent-red">Venue</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-event-primary-blue to-event-accent-red mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map Placeholder */}
          <div className="rounded-xl overflow-hidden shadow-xl border-4 border-event-primary-blue h-96">
            <div className="w-full h-full bg-gradient-to-br from-event-primary-blue via-blue-200 to-event-light-bg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-white mx-auto mb-4 opacity-80" />
                <p className="text-white text-lg font-semibold">
                  HKBK College of Engineering
                  <br />
                  Bengaluru, Karnataka
                </p>
              </div>
            </div>
          </div>

          {/* Venue Details */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-gray-800">
                ISE &amp; CSE Seminar Hall
              </h3>
              <p className="text-lg text-gray-600">
                HKBK College of Engineering
                <br />
                Nagawara, Bengaluru – 560045
                <br />
                Karnataka, India
              </p>
            </div>

            <div className="bg-gradient-to-r from-event-primary-blue to-blue-500 rounded-xl p-8 text-white space-y-4">
              <div>
                <p className="text-sm opacity-90 mb-1">Venue Type</p>
                <p className="text-xl font-bold">Offline Mode</p>
              </div>
              <div>
                <p className="text-sm opacity-90 mb-1">Date & Time</p>
                <p className="text-xl font-bold">4th and 5th December 2025 | 9:00 AM Onwards</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-event-light-bg rounded-lg p-6 border border-event-primary-blue">
                <p className="text-gray-600 text-sm mb-2">Building</p>
                <p className="text-lg font-bold text-gray-800">
                  Location Venue
                </p>
              </div>
              <div className="bg-event-light-bg rounded-lg p-6 border border-event-accent-red">
                <p className="text-gray-600 text-sm mb-2">Capacity</p>
                <p className="text-lg font-bold text-gray-800">
                  500+ Participants
                </p>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-event-accent-red to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
              <Navigation className="h-5 w-5" />
              Get Directions
            </button>

            <div className="bg-yellow-50 border border-event-gold rounded-lg p-6">
              <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <span className="text-2xl">📍</span>
                Easy to Access
              </h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>✓ Well-connected by public transport</li>
                <li>✓ Ample parking facilities available</li>
                <li>✓ Modern infrastructure and facilities</li>
                <li>✓ Wi-Fi enabled throughout the venue</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
