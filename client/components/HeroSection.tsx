import { useState, useEffect } from "react";
import { Calendar, MapPin, Download, ArrowRight } from "lucide-react";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function HeroSection() {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const targetDate = new Date("2025-12-04T09:00:00").getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeRemaining({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 pt-20 pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-6 animate-fadeIn">
            <div className="space-y-3">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-event-primary-blue">National Level</span>
                <br />
                <span className="text-event-accent-red">PROJECT EXPO</span>
                <br />
                <span className="text-gray-800">2025</span>
                <span className="text-event-accent-red font-bold"> 4th and 5th December</span>
              </h1>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              Celebrating innovation, creativity, and technical excellence of
              young minds.
            </p>

            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-gray-700">
                <Calendar className="h-5 w-5 text-event-accent-red" />
                <span className="font-medium">
                  4th and 5th December 2025 | 9:00 AM Onwards
                </span>
              </div>
              <div className="flex items-start gap-3 text-gray-700">
                <MapPin className="h-5 w-5 text-event-accent-red flex-shrink-0 mt-0.5" />
                <span className="font-medium">
                  ISE &amp; CSE Seminar Hall – Offline Mode
                  <br />
                  HKBK College of Engineering, Bengaluru
                </span>
              </div>
            </div>

            {/* CTA - Download Brochure */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <a
                href="/brochure.pdf"
                download
                className="border-2 border-event-accent-red text-event-accent-red hover:bg-red-50 font-bold py-3 px-8 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Download className="h-5 w-5" />
                Download Brochure
              </a>
            </div>
          </div>

          {/* Right Side - GIF Animation */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              {/* Subtle glow effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-event-primary-blue/20 via-event-accent-red/20 to-event-primary-blue/20 rounded-3xl blur-2xl"></div>
              
              {/* Modern minimal card */}
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-gray-100/50 overflow-hidden">
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-red-50/30 pointer-events-none"></div>
                
                {/* GIF Container */}
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-white">
                  <img
                    src="/hero.gif"
                    alt="Innovation & Excellence"
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </div>
                
                {/* Text overlay */}
                <div className="relative mt-6 text-center">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    Innovation & Excellence
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Showcase your technical skills and creative solutions to real-world problems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <h3 className="text-center text-xl font-bold text-gray-800 mb-8">
            Event Countdown
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { label: "Days", value: timeRemaining.days },
              { label: "Hours", value: timeRemaining.hours },
              { label: "Minutes", value: timeRemaining.minutes },
              { label: "Seconds", value: timeRemaining.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-lg p-4 shadow-md border border-gray-100 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-3xl font-bold text-event-primary-blue">
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="text-sm text-gray-600 mt-2">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Organized By Ribbon */}
      <div className="bg-event-accent-red py-3 mt-8 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white text-center font-semibold text-sm sm:text-base leading-relaxed">
            <span className="font-bold uppercase tracking-wide">Organized By :</span>{" "}
            Department of Information Science and Engineering and Department of Computer Science and Engineering
          </p>
        </div>
      </div>
    </section>
  );
}

// Chief Guest Section
export function ChiefGuestSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="text-event-primary-blue">Chief Guest</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-event-primary-blue to-event-accent-red mx-auto"></div>
        </div>
        
        <div className="flex justify-center">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 p-8 md:p-12 max-w-lg w-full">
            <div className="flex flex-col items-center gap-6">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-event-primary-blue shadow-xl">
                <img
                  src="/organizers/Cheif-guest.jpg"
                  alt="Dr. Chandrakanta Kumar"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.nextElementSibling) {
                      (target.nextElementSibling as HTMLElement).style.display = 'flex';
                    }
                  }}
                />
                <div className="w-full h-full bg-gray-200 flex items-center justify-center hidden">
                  <span className="text-gray-400 text-sm">Image Placeholder</span>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Dr. Chandrakanta Kumar</h3>
                <p className="text-base md:text-lg text-gray-600 font-medium">FNAE, FNASc</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
