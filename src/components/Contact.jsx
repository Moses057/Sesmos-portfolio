export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-10">
          Contact Me
        </h2>

        <form className="space-y-6 bg-slate-900 p-8 rounded-2xl border border-slate-800">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-slate-800 text-white"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-slate-800 text-white"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-3 rounded bg-slate-800 text-white"
          />

          <button
            type="submit"
            className="w-full bg-cyan-500 text-black py-3 rounded-xl font-bold"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}