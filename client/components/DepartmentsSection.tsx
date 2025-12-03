export default function DepartmentsSection() {
  const departments = [
    { name: "Dr. Smitha Kurian", department: "Computer Science and Engineering" },
    { name: "Dr. Syed Mustafa", department: "Information Science and engineering" },
    { name: "Dr. Tabassum Ara", department: "Artificial Intelligence and Machine Learning" },
    { name: "Dr. Manjunath R Kounte", department: "Electronics and Communication Engineering" },
    { name: "Dr. Saleem Sharieff", department: "Mechanical Engineering" },
  ];

  return (
    <section
      id="departments"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          <span className="text-event-primary-blue">Departments</span>{" "}
          <span className="text-event-accent-red">@ HKBKCE</span>
        </h3>
        <div className="grid grid-cols-5 gap-6">
          {departments.map((dept, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-square bg-gray-100 flex items-center justify-center min-h-[200px]">
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400 text-sm text-center px-2">Image Placeholder</span>
                </div>
              </div>
              <div className="p-4 bg-white">
                <h4 className="font-bold text-gray-800 text-base mb-2 text-center leading-tight">{dept.name}</h4>
                <p className="text-sm text-gray-600 text-center leading-tight">{dept.department}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

