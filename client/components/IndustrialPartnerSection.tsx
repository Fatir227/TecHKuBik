interface IndustrialPartner {
  logo: string;
  name: string;
}

export default function IndustrialPartnerSection() {
  // Industrial partner logos with their corresponding company names
  const industrialPartners: IndustrialPartner[] = [
    { logo: "i 1.jpeg", name: "INDIAN TECH KEYS" },
    { logo: "i 2.png", name: "KARUNADU Services Private Limited" },
    { logo: "i 3.png", name: "KRISH TECH" },
    { logo: "i 4.png", name: "YES Germany" },
    { logo: "i 5jpeg.jpeg", name: "JETKING Technologies" },
  ];

  return (
    <section
      id="industrial-partners"
      className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-event-primary-blue">Industrial</span>
            <br />
            <span className="text-event-accent-red">Partners</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-event-primary-blue to-event-accent-red mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {industrialPartners.map((partner, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl border-2 border-transparent hover:border-event-primary-blue transition-all duration-300"
            >
              {/* Blue gradient border at top */}
              <div className="h-2 bg-gradient-to-r from-event-primary-blue via-blue-400 to-event-primary-blue"></div>
              
              {/* Logo container */}
              <div className="p-8 h-48 flex items-center justify-center bg-gradient-to-br from-white to-gray-50">
                <img
                  src={`/logo/${partner.logo}`}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
              
              {/* Company name label */}
              <div className="px-4 py-4 bg-gradient-to-r from-event-primary-blue to-blue-600">
                <p className="text-xs font-bold text-white text-center uppercase tracking-wider leading-tight">
                  {partner.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

