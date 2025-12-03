export default function CompetitionSection() {
  return (
    <section
      id="competition"
      className="py-20 bg-gradient-to-br from-event-light-bg to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-event-accent-red">About</span>
            <br />
            <span className="text-event-primary-blue">Project Competition</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-event-primary-blue to-event-accent-red mx-auto mb-8"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Visual */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-event-primary-blue hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-3">💡</div>
                  <h4 className="font-bold text-gray-800 mb-2">Innovation & Creativity</h4>
                  <p className="text-gray-600 text-sm">
                    Celebrating the creative and innovative spirit of students
                  </p>
                </div>
                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-event-accent-red hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-3">🛠️</div>
                  <h4 className="font-bold text-gray-800 mb-2">Practical Solutions</h4>
                  <p className="text-gray-600 text-sm">
                    Building real solutions to real-world problems
                  </p>
                </div>
                <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-event-gold hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-3">📊</div>
                  <h4 className="font-bold text-gray-800 mb-2">Showcase Skills</h4>
                  <p className="text-gray-600 text-sm">
                    Demonstrate knowledge, creativity, and technical excellence
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              The National Level Project Expo is a premier platform where the
              brightest minds from across the nation come together to showcase
              their innovative solutions and technical prowess.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              This competition celebrates the creativity and innovation of young
              minds who are passionate about building practical solutions to
              real-life problems. Participants get the opportunity to demonstrate
              their knowledge, creativity, and technical skills in Computer
              Science & Information Science Engineering.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Beyond just competition, this expo is a platform for young engineers
              to showcase their competence, professionalism, and problem-solving
              abilities—the very qualities expected of future engineering leaders.
            </p>

            <div className="bg-gradient-to-r from-event-primary-blue to-event-accent-red rounded-lg p-6 text-white">
              <h4 className="font-bold text-lg mb-3">Key Focus Areas</h4>
              <ul className="space-y-2 text-sm">
                <li>✓ Innovation & Creativity</li>
                <li>✓ Practical Problem-Solving</li>
                <li>✓ Technical Excellence</li>
                <li>✓ Professional Development</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
