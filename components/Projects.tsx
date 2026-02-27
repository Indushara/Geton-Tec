import SectionTitle from "./SectionTitle";

interface Project {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradientFrom: string;
  gradientTo: string;
  bgColor: string;
}

const projects: Project[] = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "AI Job Portal System",
    description: "Job Portal Interface",
    gradientFrom: "from-blue-600/20",
    gradientTo: "to-purple-600/20",
    bgColor: "bg-blue-600/30",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
    title: "E-Commerce Platform",
    description: "E-Commerce Site",
    gradientFrom: "from-orange-600/20",
    gradientTo: "to-pink-600/20",
    bgColor: "bg-orange-600/30",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: "Smart Admin Dashboard",
    description: "Dashboard Interface",
    gradientFrom: "from-green-600/20",
    gradientTo: "to-teal-600/20",
    bgColor: "bg-green-600/30",
  },
];

export default function Projects() {
  return (
    <section className="relative z-10 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="Our Projects" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-700 transition-colors"
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradientFrom} ${project.gradientTo} flex items-center justify-center`}>
                <div className="text-center p-4">
                  <div className={`w-16 h-16 ${project.bgColor} rounded-lg mx-auto mb-4 flex items-center justify-center`}>
                    {project.icon}
                  </div>
                  <p className="text-sm text-gray-400">{project.description}</p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
