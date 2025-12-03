import { Users, Award, FileCheck, Trophy, Zap } from "lucide-react";

interface KeyPoint {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const keyPoints: KeyPoint[] = [
  {
    icon: <Users className="h-8 w-8" />,
    title: "Eligibility",
    description: "Diploma, UG & PG students from all branches are eligible to participate",
    color: "from-event-primary-blue to-blue-500",
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Team Size",
    description: "Form teams with minimum 2 and maximum 4 members",
    color: "from-event-accent-red to-red-500",
  },
  {
    icon: <FileCheck className="h-8 w-8" />,
    title: "Certificates",
    description: "Certificates will be issued to all participants and guides",
    color: "from-event-gold to-yellow-500",
  },
  {
    icon: <Trophy className="h-8 w-8" />,
    title: "Prizes & Recognition",
    description: "Best projects receive cash prizes and certificates",
    color: "from-event-primary-blue to-cyan-500",
  },
  {
    icon: <Award className="h-8 w-8" />,
    title: "Appreciation",
    description: "Appreciation certificates for guides and mentors",
    color: "from-event-accent-red to-pink-500",
  },
];

export default function KeyPointsSection() {
  return (
    <section
      id="key-points"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-event-primary-blue">Key</span>
            <br />
            <span className="text-event-accent-red">Points</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-event-primary-blue to-event-accent-red mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">
            Everything you need to know about participating in the expo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {keyPoints.map((point, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-slideUp"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${point.color} text-white mb-4 group-hover:scale-110 transition-transform`}
              >
                {point.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                {point.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
