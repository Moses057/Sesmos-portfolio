export default function Projects() {
  const projects = [
    {
      title: "Cloud Chat App",
      desc: "Real-time messaging application using Firebase authentication and Firestore database.",
      tech: ["React", "Firebase", "Firestore", "Auth"],
      emoji: "💬",
    },
    {
      title: "Health AI Diagnosis",
      desc: "AI-assisted system for preliminary health insights and recommendations.",
      tech: ["AI", "React", "API Integration"],
      emoji: "🧠",
    },
    {
      title: "Digital Attendance System",
      desc: "Role-based attendance tracking system with authentication and database integration.",
      tech: ["PHP", "MySQL", "Auth", "CRUD"],
      emoji: "📊",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          Projects Gallery
        </h2>

        <p className="text-center text-slate-400 mb-12">
          A collection of my software engineering and cloud projects.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((p, i) => (
            <div
              key={i}
              className="
              bg-slate-900
              border
              border-slate-800
              rounded-2xl
              p-6
              hover:border-cyan-500
              hover:-translate-y-2
              transition
              "
            >

              <div className="text-5xl mb-4">
                {p.emoji}
              </div>

              <h3 className="text-xl font-bold">
                {p.title}
              </h3>

              <p className="text-slate-400 mt-3">
                {p.desc}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {p.tech.map((t, index) => (
                  <span
                    key={index}
                    className="text-xs bg-slate-800 px-3 py-1 rounded-full text-cyan-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 mt-6">
                <button className="bg-cyan-500 px-4 py-2 rounded-lg text-sm">
                  GitHub
                </button>

                <button className="border border-cyan-500 px-4 py-2 rounded-lg text-sm">
                  Live
                </button>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}