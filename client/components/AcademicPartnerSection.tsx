interface AcademicPartner {
  logo: string;
  name: string;
}

export default function AcademicPartnerSection() {
  // Academic partner logos with their corresponding college names
  const academicPartners: AcademicPartner[] = [
    { logo: "1.jpg", name: "RajaRajeshwari College Of Technology" },
    { logo: "2.png", name: "Sambhram Institutions" },
    { logo: "3.jpg", name: "Jyothy Institude Of Technology" },
    { logo: "4.png", name: "Cambridge Institude Of Technology" },
    { logo: "5.jpg", name: "Vemana Institude Of Technology" },
    { logo: "6.jpg", name: "Nagarjuna College Of Engineering & Technology" },
    { logo: "7.jpg", name: "Vidya Vikas Educational Trust" },
    { logo: "8.png", name: "Vel Tech" },
    { logo: "9.jpg", name: "East Point Group Of Institutions" },
    { logo: "10.jpg", name: "Vivekananda Institude Of Technology" },
    { logo: "11.jpg", name: "Sri Venkateshwara Group Of Instiutios" },
    { logo: "12.png", name: "Sri Krishna Institute Of Technology" },
    { logo: "13.png", name: "SJC Institute Of Technology" },
    { logo: "14.jpg", name: "Shridevi Education" },
    { logo: "15.jpg", name: "R L J Institude of Technology" },
    { logo: "16.png", name: "Proudhadevaraya Institute Of Technology" },
    { logo: "17.png", name: "New Horizon Educational Institution" },
    { logo: "18.jpeg", name: "Dayananda Sagar Institutions" },
    { logo: "19.jpeg", name: "Government Engineering College Gangawathi" },
    { logo: "21.jpg", name: "Dayananda Sagar Institutions" },
    { logo: "22.jpeg", name: "C I T Partnering in Academic Excellence" },
    { logo: "23.jpeg", name: "Brindavan Group Of Institutions" },
  ];

  return (
    <section
      id="academic-partners"
      className="py-20 bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-6 text-white">
            <span className="text-event-primary-blue">Academic</span>
            <br />
            <span className="text-event-accent-red">Partners</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-event-primary-blue to-event-accent-red mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {academicPartners.map((partner, index) => (
            <div
              key={index}
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Gradient border at top */}
              <div className="h-1.5 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
              
              {/* Logo container */}
              <div className="p-6 h-40 flex items-center justify-center bg-white">
                <img
                  src={`/logo/${partner.logo}`}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
              
              {/* College name label */}
              <div className="px-3 py-3 bg-gray-50 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-700 text-center leading-tight">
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

