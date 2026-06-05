import { FaNetworkWired, FaServer, FaProjectDiagram, FaShieldAlt } from "react-icons/fa";

export default function Networking() {
  const skills = [
    {
      icon: <FaNetworkWired size={28} />,
      title: "Networking Basics",
      desc: "OSI model, TCP/IP, IP addressing, and subnetting fundamentals.",
    },
    {
      icon: <FaProjectDiagram size={28} />,
      title: "Routing & Switching",
      desc: "Understanding how data moves across networks using routers and switches.",
    },
    {
      icon: <FaServer size={28} />,
      title: "Network Services",
      desc: "DNS, DHCP, HTTP, and basic server-client architecture.",
    },
    {
      icon: <FaShieldAlt size={28} />,
      title: "Network Security",
      desc: "Firewalls, access control, and secure communication principles.",
    },
  ];

  return (
    <section id="network" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <h2 className="text-4xl font-bold text-center mb-4">
          Networking & Cisco Training
        </h2>

        <p className="text-center text-slate-400 mb-10">
          Building strong foundations in computer networks and infrastructure systems.
        </p>

        {/* Profile Card */}
        <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-3xl p-8 text-center mb-12 hover:border-cyan-500 transition">

          <h3 className="text-2xl font-bold text-cyan-400">
            Cisco Networking Journey
          </h3>

          <p className="text-slate-400 mt-2">
            Courses Completed:
          </p>

          <ul className="text-slate-300 mt-4 space-y-2">
            <li>✔ Introduction to Cyber Security</li>
            <li>✔ Introduction to Networks</li>
            <li>✔ Networking Basics</li>
          </ul>

        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {skills.map((item, i) => (
            <div
              key={i}
              className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 p-6 rounded-2xl hover:-translate-y-2 hover:border-cyan-500 transition"
            >
              <div className="text-cyan-400 mb-4">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold">
                {item.title}
              </h3>

              <p className="text-slate-400 mt-2 text-sm">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

        {/* Status Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">

          <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-800">
            <h3 className="text-3xl font-bold text-cyan-400">
              Beginner
            </h3>
            <p className="text-slate-400 mt-2">Networking Level</p>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-800">
            <h3 className="text-3xl font-bold text-cyan-400">
              Active
            </h3>
            <p className="text-slate-400 mt-2">Learning Status</p>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-800">
            <h3 className="text-3xl font-bold text-cyan-400">
              Network Engineer Trainee
            </h3>
            <p className="text-slate-400 mt-2">Career Path</p>
          </div>

        </div>

      </div>
    </section>
  );
}