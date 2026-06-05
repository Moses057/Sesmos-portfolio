export default function Timeline() {
  const events = [
    { year: "2007", text: "Started Primary School" },
    { year: "2016", text: "Joined Secondary School" },
    { year: "2021", text: "Started Informatics at Rongo University" },
    { year: "2023", text: "Built Attendance System" },
    { year: "2024", text: "Started Cloud & AI Projects" },
    { year: "2025", text: "Cisco Networking Training" },
    { year: "2026", text: "TryHackMe Cybersecurity Path" },
  ];

  return (
    <section className="py-24 px-6 bg-slate-950">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          My Journey
        </h2>

        <div className="space-y-6">

          {events.map((e, i) => (
            <div
              key={i}
              className="flex gap-6 items-start bg-slate-900 p-6 rounded-2xl border border-slate-800"
            >
              <div className="text-cyan-400 font-bold text-xl w-20">
                {e.year}
              </div>

              <div className="text-slate-300">
                {e.text}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}