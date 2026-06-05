export default function Stats() {
  const stats = [
    { title: "Projects Built", value: "3+" },
    { title: "Technical Domains", value: "4" },
    { title: "Networking Courses", value: "3" },
    { title: "Cyber Path", value: "Active" },
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center"
          >
            <h3 className="text-4xl font-bold text-cyan-400">
              {item.value}
            </h3>

            <p className="mt-2 text-slate-400">
              {item.title}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}