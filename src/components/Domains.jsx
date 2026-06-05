import {
  FaCode,
  FaCloud,
  FaShieldAlt,
  FaNetworkWired,
} from "react-icons/fa";

export default function Domains() {
  const domains = [
    {
      icon: <FaCode size={40} />,
      title: "Software Development",
      skills: [
        "React",
        "JavaScript",
        "PHP",
        "MySQL",
        "Firebase",
      ],
    },
    {
      icon: <FaCloud size={40} />,
      title: "Cloud Computing",
      skills: [
        "Firestore",
        "Authentication",
        "Cloud Functions",
        "Hosting",
        "Storage",
      ],
    },
    {
      icon: <FaShieldAlt size={40} />,
      title: "Cybersecurity",
      skills: [
        "TryHackMe",
        "Linux",
        "Nmap",
        "Enumeration",
        "Web Security",
      ],
    },
    {
      icon: <FaNetworkWired size={40} />,
      title: "Networking",
      skills: [
        "Cisco",
        "Routing",
        "Switching",
        "Subnetting",
        "Troubleshooting",
      ],
    },
  ];

  return (
    <section id="domains" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          Technical Domains
        </h2>

        <p className="text-center text-slate-400 mb-14">
          Areas of technology I actively explore and develop.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {domains.map((domain, index) => (
            <div
              key={index}
              className="
              bg-slate-900
              border
              border-slate-800
              rounded-3xl
              p-8
              hover:border-cyan-500
              hover:-translate-y-2
              transition
              duration-300
              "
            >
              <div className="text-cyan-400 mb-5">
                {domain.icon}
              </div>

              <h3 className="text-xl font-semibold mb-4">
                {domain.title}
              </h3>

              <ul className="space-y-2 text-slate-400">
                {domain.skills.map((skill, i) => (
                  <li key={i}>
                    • {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}