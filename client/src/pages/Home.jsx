import { motion } from "framer-motion";
import { Code2, Palette, Sparkles, Github, Linkedin, Mail } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-indigo-600 font-medium mb-4">
            Frontend Developer • UI Engineer
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            I Build
            <span className="text-indigo-600"> Modern UI Experiences</span>
            <br />
            That Get You Hired
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl">
            Frontend developer focused on crafting clean, scalable, and
            user-centric interfaces using React, modern CSS, and design systems.
          </p>
          <div className="mt-8 flex gap-4">
            <Button className="px-6 py-6 text-base">View Projects</Button>
            <Button variant="outline" className="px-6 py-6 text-base">
              Contact Me
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="rounded-2xl shadow-xl">
            <CardContent className="p-8">
              <p className="font-semibold mb-4">Tech Snapshot</p>
              <div className="grid grid-cols-2 gap-4">
                <Stat label="Experience" value="2+ Years" />
                <Stat label="Projects" value="15+" />
                <Stat label="UI Systems" value="5+" />
                <Stat label="Commits" value="1k+" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Skills */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          What I Do Best
        </h2>
        <p className="text-center text-slate-600 mt-4 max-w-2xl mx-auto">
          I combine engineering mindset with strong UI/UX fundamentals.
        </p>

        <div className="mt-14 grid md:grid-cols-3 gap-8">
          <Skill
            icon={<Code2 />}
            title="Frontend Engineering"
            desc="React, state management, component architecture, performance optimization."
          />
          <Skill
            icon={<Palette />}
            title="UI / UX Design"
            desc="Design systems, spacing, typography, accessibility, pixel-perfect layouts."
          />
          <Skill
            icon={<Sparkles />}
            title="Modern Tooling"
            desc="Vite, Tailwind, Framer Motion, Git, API integration."
          />
        </div>
      </section>

      {/* Projects */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl md:text-4xl font-bold">Selected Projects</h3>
          <p className="mt-4 text-slate-300 max-w-xl">
            Real-world projects that demonstrate clean code, scalable UI, and
            strong UX.
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <Project title="CRM Dashboard" />
            <Project title="Authentication System" />
            <Project title="Hiring Platform UI" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Let’s Work Together</h2>
        <p className="mt-4 text-slate-600">
          Open to frontend roles and freelance projects.
        </p>
        <div className="mt-8 flex justify-center gap-6">
          <IconLink icon={<Github />} />
          <IconLink icon={<Linkedin />} />
          <IconLink icon={<Mail />} />
        </div>
      </section>
    </div>
  );
}

const Button = ({ children, variant = "primary" }) => (
  <button
    className={`px-6 py-3 rounded-xl font-medium transition ${
      variant === "outline"
        ? "border border-slate-300 hover:bg-slate-100"
        : "bg-indigo-600 text-white hover:bg-indigo-700"
    }`}
  >
    {children}
  </button>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-2xl shadow-md ${className}`}>
    {children}
  </div>
);

const CardContent = ({ children }) => <div className="p-6">{children}</div>;

function Skill({ icon, title, desc }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white rounded-2xl shadow-md p-8"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-4">
        {icon}
      </div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-slate-600">{desc}</p>
    </motion.div>
  );
}

function Project({ title }) {
  return (
    <Card className="rounded-2xl bg-slate-800 border-slate-700">
      <CardContent className="p-6">
        <p className="font-semibold mb-2">{title}</p>
        <p className="text-slate-400 text-sm">
          Modern UI, real-world logic, scalable components.
        </p>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-slate-50 rounded-xl p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

function IconLink({ icon }) {
  return (
    <div className="w-12 h-12 flex items-center justify-center rounded-full border hover:bg-slate-100 cursor-pointer">
      {icon}
    </div>
  );
}
