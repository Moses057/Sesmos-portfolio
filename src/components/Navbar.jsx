import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 backdrop-blur-lg bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-cyan-400">
          MW
        </h1>

        <div className="hidden md:flex gap-8 text-sm">
          <Link to="home" smooth={true}>Home</Link>
          <Link to="about" smooth={true}>About</Link>
          <Link to="skills" smooth={true}>Skills</Link>
          <Link to="domains" smooth={true}>Domains</Link>
          <Link to="projects" smooth={true}>Projects</Link>
          <Link to="cyber" smooth={true}>Cyber</Link>
          <Link to="network" smooth={true}>Network</Link>
          <Link to="contact" smooth={true}>Contact</Link>
        </div>
      </div>
    </nav>
  );
}