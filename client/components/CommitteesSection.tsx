import React from "react";

interface CommitteeRole {
  name: string;
  designation: string;
  image?: string;
}

interface AdvisoryMember {
  name: string;
  detail: string;
  image?: string;
}

interface DepartmentCoordinator {
  name: string;
  detail: string;
  image?: string;
}

// Helper function to map names to image files
function getImagePath(name: string): string | undefined {
  const imageMap: Record<string, string> = {
    "Shri C. M. Ibrahim": "C M ibrahim.jpg",
    "Shri C. M. Faiz Mohammed": "faiz.jpg",
    "Dr. Mohammed Riyaz Ahmed": "principal.jpg",
    "Dr. A. Syed Mustafa": "mustafa.jpg",
    "Dr. Smitha Kurian": "smitha.jpg",
    "Dr.Mohammad Aamir Almas": "aamir.jpg",
    "Dr. Josephine Prem Kumar": "josephine.jpg",
    "Dr. Manjunatha V": "manjunath.jpg",
    "Mr. Harisha": "harisha.jpg",
    "Dr.R.Dinesh": "Dinesh.jpg",
    "Prof. Ateeq Ahmed": "Ateeq.jpg",
    "Dr. Venkatesan C": "Venkatesanc.jpg",
    "Dr. Suraiya Tarannum": "Suraiya.jpg",
    "Dr. Parvathy Thampi": "Parvathy.jpg",
    "Dr Suhas A R": "Suhas.jpg",
    "Priyanka Desai": "priyanka.jpg",
    "Dr Manjunath G Asuti": "manjunath.jpg",
    "Shaikh Asadur Rehaman": "shaik_asadur.jpg",
    "Dr Upendra": "upendra.jpg",
    "Dr Rahul Dasharath Gavas": "rahul.jpg",
    "Dr. Vilasini": "valsini.jpg",
    "Dr. B. Loganayagi": "Loganayagi.jpg",
    // Add more mappings as needed
  };

  const imageFile = imageMap[name];
  return imageFile ? `/organizers/${imageFile}` : undefined;
}

const committeeMembers: CommitteeRole[] = [
  { name: "Shri C. M. Ibrahim", designation: "Chairman", image: getImagePath("Shri C. M. Ibrahim") },
  { name: "Shri C. M. Faiz Mohammed", designation: "Director", image: getImagePath("Shri C. M. Faiz Mohammed") },
  { name: "Dr. Mohammed Riyaz Ahmed", designation: "Principal", image: getImagePath("Dr. Mohammed Riyaz Ahmed") },
];

const organizers: CommitteeRole[] = [
  { name: "Dr. A. Syed Mustafa", designation: "Prof & Head, ISE", image: getImagePath("Dr. A. Syed Mustafa") },
  { name: "Dr. Smitha Kurian", designation: "Prof & Head, CSE", image: getImagePath("Dr. Smitha Kurian") },
];

const coordinators: CommitteeRole[] = [
  { name: "Dr. V Balaji Vijayan", designation: "prof - ISE" },
  { name: "Dr. Dushyanta N D", designation: "prof - CSE" },
];

const advisoryMembers: AdvisoryMember[] = [
  {
    name: "Dr. Sudarshan Kumar Vallur",
    detail: "Prof, Delhi Technological University",
    image: getImagePath("Dr. Sudarshan Kumar Vallur"),
  },
  {
    name: "Dr. Manjunatha V",
    detail: "Principal Engineer, Siemens EDA India Pvt Ltd",
    image: getImagePath("Dr. Manjunatha V"),
  },
  {
    name: "Dr. Tabassum Ara, Dean(IIC)",
    detail: "Prof & Head, AIML, HKBKCE, Bengaluru",
    image: getImagePath("Dr. Tabassum Ara, Dean(IIC)"),
  },
  {
    name: "Dr. Manjunath R Kounte",
    detail: "Dean (Academics), Prof & Head, ECE, HKBKCE, Bengaluru",
    image: undefined,
  },
  {
    name: "Dr. Salim Sharieff",
    detail: "Prof & Head, ME, HKBKCE, Bengaluru",
    image: getImagePath("Dr. Salim Sharieff"),
  },
  {
    name: "Dr. Varalatchoumy M",
    detail: "Prof & Head, AIML, CIT, Bengaluru",
    image: getImagePath("Dr. Varalatchoumy M"),
  },
  {
    name: "Dr. Sasi Kumar M",
    detail: "Prof & Head, CSE, KNSIT, Bengaluru",
    image: getImagePath("Dr. Sasi Kumar M"),
  },
  {
    name: "Dr. Deepak N R",
    detail: "Prof & Head, AIT, Bengaluru",
    image: getImagePath("Dr. Deepak N R"),
  },
  {
    name: "Dr. I. Manimozhi",
    detail: "Prof & Head, EPCET, Bengaluru",
    image: getImagePath("Dr. I. Manimozhi"),
  },
  {
    name: "Dr. Josephine Prem Kumar",
    detail: "Prof, CSE, CIT, Bengaluru",
    image: getImagePath("Dr. Josephine Prem Kumar"),
  },
  {
    name: "Dr. Prakash Jadhav",
    detail: "Prof & Head, APSCE, Bengaluru",
    image: getImagePath("Dr. Prakash Jadhav"),
  },
  {
    name: "Dr. Mallikarjun Mudda",
    detail: "Prof, SIST Hyderabad",
    image: getImagePath("Dr. Mallikarjun Mudda"),
  },
];

const departmentCoordinators: DepartmentCoordinator[] = [
  {
    name: "Dr. S. Sivarajan",
    detail: "Assoc. Prof, CSE",
    image: getImagePath("Dr. S. Sivarajan"),
  },
  {
    name: "Dr. Mohammad Aamir Almas",
    detail: "Assoc. Prof, ISE",
    image: getImagePath("Dr. Mohammad Aamir Almas"),
  },
  {
    name: "Dr. Nehal Ahmed",
    detail: "Asst. Prof, ME",
    image: getImagePath("Dr. Nehal Ahmed"),
  },
  {
    name: "Prof. Afreen Kubra",
    detail: "Asst. Prof, AIML",
    image: getImagePath("Prof. Afreen Kubra"),
  },
  {
    name: "Prof. Najmusher H",
    detail: "Asst. Prof, CSE",
    image: getImagePath("Prof. Najmusher H"),
  },
  {
    name: "Prof. Keerthi",
    detail: "Asst. Prof, CSE",
    image: getImagePath("Prof. Keerthi"),
  },
  {
    name: "Prof. Sheikh Haroon Safdar",
    detail: "Asst. Prof, ECE",
    image: getImagePath("Prof. Sheikh Haroon Safdar"),
  },
  {
    name: "Prof. Reshma Jinto",
    detail: "Asst. Prof, ECE",
    image: getImagePath("Prof. Reshma Jinto"),
  },
  {
    name: "Prof. Nisha Alexander",
    detail: "Asst. Prof, ECE",
    image: getImagePath("Prof. Nisha Alexander"),
  },
  {
    name: "Prof. Esther Priscilla E",
    detail: "Asst. Prof, ISE",
    image: undefined,
  },
  {
    name: "Prof. Chandana S N",
    detail: "Asst. Prof, ISE",
    image: getImagePath("Prof. Chandana S N"),
  },
];

// Juries data with 16 members
const juries: CommitteeRole[] = [
  { name: "Dr. Josephine Prem Kumar", designation: "Professor, Cambridge Institute of Technology, Bengaluru", image: getImagePath("Dr. Josephine Prem Kumar") },
  { name: "Mr. Harisha", designation: "CTO and Co-Founder, Karunadu Technologies Pvt Ltd, Bengaluru", image: getImagePath("Mr. Harisha") },
  { name: "Dr.R.Dinesh", designation: "Professor, Dept. of Information Science & Engineering", image: getImagePath("Dr.R.Dinesh") },
  { name: "Dr.Mohammad Aamir Almas", designation: "Associate Professor, Dept. of Information Science & Engineering", image: getImagePath("Dr.Mohammad Aamir Almas") },
  { name: "Prof. Ateeq Ahmed", designation: "Assistant Professor, Dept. of Information Science & Engineering", image: getImagePath("Prof. Ateeq Ahmed") },
  { name: "Dr. Venkatesan C", designation: "Professor, venkatesanc.ec@hkbk.edu.in", image: getImagePath("Dr. Venkatesan C") },
  { name: "Dr. Suraiya Tarannum", designation: "Professor, suraiyat.ec@hkbk.edu.in", image: getImagePath("Dr. Suraiya Tarannum") },
  { name: "Dr. Parvathy Thampi", designation: "Associate Professor, parvathy.ec@hkbk.edu.in", image: getImagePath("Dr. Parvathy Thampi") },
  { name: "Dr Suhas A R", designation: "Associate Professor, suhasa.ec@hkbk.edu.in", image: getImagePath("Dr Suhas A R") },
  { name: "Priyanka Desai", designation: "Dept- ECE", image: getImagePath("Priyanka Desai") },
  { name: "Dr Manjunath G Asuti", designation: "Dept- ECE", image: getImagePath("Dr Manjunath G Asuti") },
  { name: "Shaikh Asadur Rehaman", designation: "Dept- ECE", image: getImagePath("Shaikh Asadur Rehaman") },
  { name: "Dr Upendra", designation: "Dept- ECE", image: getImagePath("Dr Upendra") },
  { name: "Dr Rahul Dasharath Gavas", designation: "Dept- ECE", image: getImagePath("Dr Rahul Dasharath Gavas") },
  { name: "Dr. Vilasini", designation: "Professor, CSE, HKBKCE", image: getImagePath("Dr. Vilasini") },
  { name: "Dr. B. Loganayagi", designation: "Professor, Dept. of Information Science & Engineering", image: getImagePath("Dr. B. Loganayagi") },
];

interface CommitteeRowProps {
  role: CommitteeRole;
}

function CommitteeRow({ role }: CommitteeRowProps) {
  const [imageError, setImageError] = React.useState(false);
  
  return (
    <div className="flex flex-col items-center gap-3 p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-event-primary-blue hover:shadow-lg transition-all duration-200 w-48 h-48">
      <div className="w-32 h-32 flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-gray-300">
        {role.image && !imageError ? (
          <img
            src={role.image}
            alt={role.name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-xs text-center px-2">Image</span>
          </div>
        )}
      </div>
      <div className="flex flex-col items-center text-center gap-1">
        <h4 className="font-semibold text-gray-800 text-sm leading-tight">{role.name}</h4>
        <span className="text-xs font-medium text-event-primary-blue bg-event-light-bg px-2 py-1 rounded-full">
          {role.designation}
        </span>
      </div>
    </div>
  );
}

interface CoordinatorCardProps {
  coordinator: DepartmentCoordinator;
}

function CoordinatorCard({ coordinator }: CoordinatorCardProps) {
  const [imageError, setImageError] = React.useState(false);
  
  return (
    <div className="flex flex-col items-center gap-3 p-4 bg-white rounded-lg border border-gray-100 hover:border-event-primary-blue hover:shadow-md transition-all duration-200 w-48 h-48">
      <div className="w-32 h-32 flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
        {coordinator.image && !imageError ? (
          <img
            src={coordinator.image}
            alt={coordinator.name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-xs text-center px-2">Image</span>
          </div>
        )}
      </div>
      <div className="flex flex-col items-center text-center gap-1">
        <h4 className="font-semibold text-gray-800 text-sm leading-tight">{coordinator.name}</h4>
        <span className="text-xs font-medium text-event-primary-blue bg-event-light-bg px-2 py-1 rounded-full">
          {coordinator.detail}
        </span>
      </div>
    </div>
  );
}

interface AdvisoryCardProps {
  member: AdvisoryMember;
}

function AdvisoryCard({ member }: AdvisoryCardProps) {
  const [imageError, setImageError] = React.useState(false);
  
  return (
    <div className="flex flex-col items-center gap-3 p-4 bg-white rounded-lg border border-gray-100 hover:border-event-primary-blue hover:shadow-md transition-all duration-200 w-48 h-48">
      <div className="w-32 h-32 flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
        {member.image && !imageError ? (
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-xs text-center px-2">Image</span>
          </div>
        )}
      </div>
      <div className="flex flex-col items-center text-center gap-1">
        <h4 className="font-semibold text-gray-800 text-sm leading-tight">{member.name}</h4>
        <span className="text-xs font-medium text-event-primary-blue bg-event-light-bg px-2 py-1 rounded-full text-center">
          {member.detail}
        </span>
      </div>
    </div>
  );
}

export default function CommitteesSection() {
  return (
    <section
      id="committees"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-event-primary-blue">Committees</span>
            <br />
            <span className="text-event-accent-red">& Organizers</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-event-primary-blue to-event-accent-red mx-auto"></div>
        </div>

        <div className="space-y-16">
          {/* Committee Members */}
          <div className="animate-slideUp">
            <div className="flex flex-wrap gap-4 justify-center">
              {committeeMembers.map((role, index) => (
                <CommitteeRow key={index} role={role} />
              ))}
            </div>
          </div>

          {/* Organizers */}
          <div className="animate-slideUp" style={{ animationDelay: "300ms" }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <div className="h-1 w-6 bg-event-primary-blue rounded"></div>
              Organizers
            </h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {organizers.map((role, index) => (
                <CommitteeRow key={index} role={role} />
              ))}
            </div>
          </div>

          {/* Juries */}
          <div className="animate-slideUp" style={{ animationDelay: "350ms" }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <div className="h-1 w-6 bg-event-accent-red rounded"></div>
              Juries
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6 justify-center">
              {juries.map((jury, index) => (
                <CommitteeRow key={index} role={jury} />
              ))}
            </div>
          </div>

          {/* Co-ordinators */}
          <div className="animate-slideUp" style={{ animationDelay: "400ms" }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <div className="h-1 w-6 bg-event-primary-blue rounded"></div>
              Co-ordinators
            </h3>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
              <ul className="space-y-5">
                {coordinators.map((role) => (
                  <li key={role.name} className="flex items-start gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-event-primary-blue flex-shrink-0"></span>
                    <div>
                      <p className="font-semibold text-gray-900">{role.name}</p>
                      <p className="text-sm text-gray-600">{role.designation}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Advisory Committee */}
          <div className="animate-slideUp" style={{ animationDelay: "450ms" }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <div className="h-1 w-6 bg-event-accent-red rounded"></div>
              Advisory Committee
            </h3>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
              <ul className="space-y-5">
                {advisoryMembers.map((member) => (
                  <li key={member.name} className="flex items-start gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-event-accent-red flex-shrink-0"></span>
                    <div>
                      <p className="font-semibold text-gray-900">{member.name}</p>
                      <p className="text-sm text-gray-600">{member.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Department Level Coordinators */}
          <div className="animate-slideUp" style={{ animationDelay: "550ms" }}>
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <div className="h-1 w-6 bg-event-gold rounded"></div>
              Department Level Co-ordinators
            </h3>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
              <ul className="space-y-5">
                {departmentCoordinators.map((coordinator) => (
                  <li key={coordinator.name} className="flex items-start gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-event-gold flex-shrink-0"></span>
                    <div>
                      <p className="font-semibold text-gray-900">{coordinator.name}</p>
                      <p className="text-sm text-gray-600">{coordinator.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
