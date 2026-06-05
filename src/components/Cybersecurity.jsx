import { FaUserSecret, FaLinux, FaNetworkWired, FaBug } from "react-icons/fa";

export default function Cybersecurity() {
  const skills = [
    {
      icon: <FaLinux size={30} />,
      title: "Linux Fundamentals",
      desc: "Command-line navigation, permissions, and system operations.",
    },
    {
      icon: <FaNetworkWired size={30} />,
      title: "Networking Security",
      desc: "Understanding protocols, ports, and network behavior.",
    },
    {
      icon: <FaBug size={30} />,
      title: "Vulnerability Assessment",
      desc: "Identifying system and web application weaknesses.",
    },
    {
      icon: <FaUserSecret size={30} />,
      title: "Penetration Testing Basics",
      desc: "Intro to ethical hacking techniques and methodologies.",
    },
  ];

  return (
    <section id="cyber" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <h2 className="text-4xl font-bold text-center mb-4">
          Cybersecurity Journey
        </h2>

        <p className="text-center text-slate-400 mb-10">
          Hands-on learning through TryHackMe and cybersecurity labs.
        </p>

        {/* TryHackMe Profile Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-12 text-center hover:border-cyan-500 transition">

          <h3 className="text-2xl font-bold text-cyan-400">
            TryHackMe Profile
          </h3>

          <p className="text-slate-400 mt-2">
            Username: Sesmoke1
          </p>

          <a
            href="https://tryhackme.com/p/Sesmoke1"
            target="_blank"
            className="inline-block mt-4 bg-cyan-500 px-6 py-2 rounded-xl text-black font-medium"
          >
            View Profile
          </a>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {skills.map((item, i) => (
            <div
              key={i}
              className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:-translate-y-2 hover:border-cyan-500 transition"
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

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <h3 className="text-3xl font-bold text-cyan-400">
              Beginner
            </h3>
            <p className="text-slate-400 mt-2">Current Level</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <h3 className="text-3xl font-bold text-cyan-400">
              Active
            </h3>
            <p className="text-slate-400 mt-2">Learning Status</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <h3 className="text-3xl font-bold text-cyan-400">
              Junior Pentester
            </h3>
            <p className="text-slate-400 mt-2">Career Path</p>
          </div>

        </div>

      </div>
    </section>
  );
}