export default function FeaturedProject() {
  return (
    <section
      id="projects"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          Featured Project
        </h2>

        <p className="text-center text-slate-400 mb-12">
          A showcase of one of my most impactful software projects.
        </p>

        <div
          className="
          bg-slate-900
          border
          border-slate-800
          rounded-3xl
          overflow-hidden
          lg:grid
          lg:grid-cols-2
          "
        >

          {/* Screenshot Placeholder */}

          <div className="bg-slate-800 flex items-center justify-center min-h-[350px]">

            <div className="text-center">

              <div className="text-7xl mb-4">
                💻
              </div>

              <h3 className="text-xl font-semibold">
                Attendance System Screenshot
              </h3>

              <p className="text-slate-400 mt-2">
                Replace with actual screenshot later
              </p>

            </div>

          </div>

          {/* Content */}

          <div className="p-10">

            <span className="bg-cyan-500 text-black px-3 py-1 rounded-full text-sm font-medium">
              Featured Project
            </span>

            <h3 className="text-3xl font-bold mt-6">
              Digital Class Attendance System
            </h3>

            <p className="text-slate-400 mt-6 leading-8">
              A role-based attendance management system that
              allows users to register, authenticate and
              track attendance records efficiently.
            </p>

            <div className="mt-8">

              <h4 className="font-semibold mb-4">
                Key Features
              </h4>

              <ul className="space-y-3 text-slate-300">

                <li>✓ User Authentication</li>

                <li>✓ Attendance Tracking</li>

                <li>✓ Database Integration</li>

                <li>✓ Admin Management</li>

                <li>✓ Role-Based Access Control</li>

              </ul>

            </div>

            <div className="flex gap-4 mt-10">

              <button className="bg-cyan-500 px-6 py-3 rounded-xl font-medium">
                GitHub
              </button>

              <button className="border border-cyan-500 px-6 py-3 rounded-xl">
                Live Demo
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}