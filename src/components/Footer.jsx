export default function Footer() {
  return (
    <footer className="py-10 border-t border-slate-800 text-center text-slate-400">
      <p className="text-cyan-400 font-semibold text-lg">
        Moses Wanyonyi
      </p>

      <p className="mt-2">
        Software Developer • Cloud Enthusiast • Cybersecurity Learner • Networking Trainee
      </p>

      <div className="flex justify-center gap-6 mt-4 text-sm">
        <a href="https://github.com/Moses057">GitHub</a>
        <a href="https://www.linkedin.com/in/wanyonyi-moses-64a710292/">LinkedIn</a>
        <a href="https://tryhackme.com/p/Sesmoke1">TryHackMe</a>
      </div>

      <p className="mt-6 text-xs text-slate-500">
        © 2026 All rights reserved.
      </p>
    </footer>
  );
}