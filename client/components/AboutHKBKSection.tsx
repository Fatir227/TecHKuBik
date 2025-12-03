export default function AboutHKBKSection() {
  return (
    <section
      id="about"
      className="py-20 bg-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-event-primary-blue to-event-accent-red"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image/Visual */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md h-96 rounded-2xl overflow-hidden shadow-xl border-4 border-event-primary-blue">
              {/* Campus Image */}
              <img
                src="/college.jpg"
                alt="HKBK College of Engineering campus"
                className="w-full h-full object-cover"
              />
              {/* Overlay label */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex items-end justify-center pb-6">
                <p className="px-4 py-2 rounded-full bg-black/50 text-white text-sm sm:text-base font-semibold">
                  HKBK Campus
                </p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold mb-4">
                <span className="text-event-primary-blue">About</span>
                <br />
                <span className="text-event-accent-red">HKBK College of Engineering</span>
              </h2>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed">
              HKBK College of Engineering is a premier educational institution
              with a rich legacy of academic excellence and innovation. Our
              institution is dedicated to nurturing bright minds and developing
              responsible engineers who contribute meaningfully to society.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-event-primary-blue text-white">
                    ✓
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Wi-Fi Enabled Campus</h4>
                  <p className="text-gray-600">
                    Fully connected infrastructure supporting modern learning
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-event-primary-blue text-white">
                    ✓
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Strong Value System</h4>
                  <p className="text-gray-600">
                    Committed to ethical and holistic development of students
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-event-primary-blue text-white">
                    ✓
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Responsible Citizens</h4>
                  <p className="text-gray-600">
                    Developing engineers who understand their social responsibility
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-event-primary-blue text-white">
                    ✓
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">Long-Standing Reputation</h4>
                  <p className="text-gray-600">
                    Decades of excellence in engineering education
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accreditation & Partner Logos */}
        <div className="mt-16 animate-slideUp">
          <div className="group bg-white rounded-xl p-6 shadow-md border border-gray-100 overflow-hidden">
            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
              Accreditations &amp; Associations
            </h3>
            <div className="relative w-full overflow-hidden py-2 flex items-center justify-center">
              <img
                src="/public/partner-logos.png"
                alt="Accreditation and association logos"
                className="h-16 sm:h-20 w-auto object-contain opacity-90 group-hover:scale-125 transition-transform duration-300 origin-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
