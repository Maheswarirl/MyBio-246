import { FaGithub } from "react-icons/fa";

function Projects() {

  const projects = [
    {
      title: "Online Gadgets Store",
      description:
        "Full-stack eCommerce platform built using Spring Boot & Angular with 30% performance optimization.",
      tech: ["Java", "Spring Boot", "Angular", "MySQL"],
      github: "#",
    },
    {
      title: "Expense Tracker Application",
      description:
        "REST-based expense tracking system using React & Spring Boot with MongoDB integration.",
      tech: ["React", "Spring Boot", "MongoDB"],
      github: "#",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-black to-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((project, index) => (
            <div
              key={index}
              className="relative bg-white/5 backdrop-blur-lg border border-purple-800 rounded-3xl p-8 hover:scale-105 transition duration-300 group"
            >

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-600 opacity-0 group-hover:opacity-20 blur-2xl transition duration-300"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-6">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-1 text-sm rounded-full bg-purple-900/50 border border-purple-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <a
                  href={project.github}
                  target="_blank"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400 hover:bg-cyan-500 hover:text-black transition duration-300"
                >
                  <FaGithub />
                  View Code
                </a>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
