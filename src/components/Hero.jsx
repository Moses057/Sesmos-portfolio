import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      {/* subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 opacity-90" />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src="https://placehold.co/400x400"
            alt="Profile"
            className="w-72 h-72 md:w-80 md:h-80 rounded-full object-cover border-4 border-cyan-500 shadow-2xl hover:scale-105 transition"
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-cyan-400 font-semibold mb-3 tracking-widest">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Moses Wanyonyi
          </h1>

          <div className="mt-4 text-2xl text-cyan-400 font-medium">
            <TypeAnimation
              sequence={[
                "Software Developer",
                2000,
                "Cloud Computing Enthusiast",
                2000,
                "Cybersecurity Learner",
                2000,
                "Cisco Networking Trainee",
                2000,
              ]}
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 text-slate-300 text-lg leading-relaxed max-w-xl">
            I design and build secure, scalable, and intelligent digital systems
            across software development, cloud computing, cybersecurity, and networking.
          </p>



          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="/cv.pdf"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 shadow-lg"
              >
                Download CV
              </a>

              <a
                href="#projects"
                className="border border-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-500 hover:text-black"
              >
                View Projects
              </a>

            </div>

        
          {/* Social Links */}
          <div className="flex gap-6 mt-8 text-slate-400 text-sm">

            <a
              href="https://github.com/Moses057"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/wanyonyi-moses-64a710292/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              LinkedIn
            </a>

            <a
              href="https://tryhackme.com/p/Sesmoke1"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              TryHackMe
            </a>

          </div>
        </motion.div>
      </div>
    </section>
  );
}