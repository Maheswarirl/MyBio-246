import { FaJava, FaReact, FaNodeJs, FaGitAlt, FaDocker, FaAws } from "react-icons/fa";
import { SiSpringboot, SiAngular, SiMysql, SiMongodb } from "react-icons/si";

function Skills() {

  const skills = [
    { name: "Java", icon: <FaJava size={40} /> },
    { name: "Spring Boot", icon: <SiSpringboot size={40} /> },
    { name: "React", icon: <FaReact size={40} /> },
    { name: "Angular", icon: <SiAngular size={40} /> },
    { name: "Node.js", icon: <FaNodeJs size={40} /> },
    { name: "MySQL", icon: <SiMysql size={40} /> },
    { name: "MongoDB", icon: <SiMongodb size={40} /> },
    { name: "Git", icon: <FaGitAlt size={40} /> },
    { name: "Docker", icon: <FaDocker size={40} /> },
    { name: "AWS", icon: <FaAws size={40} /> },
  ];

  return (
    <section id="skills" className="py-24 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Technical Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="group relative bg-slate-900 p-6 rounded-2xl border border-purple-800 hover:border-cyan-400 transition duration-300 hover:scale-105 text-center"
            >

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 opacity-0 group-hover:opacity-20 blur-xl rounded-2xl transition duration-300"></div>

              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className="text-cyan-400 group-hover:text-purple-400 transition duration-300">
                  {skill.icon}
                </div>

                <p className="text-gray-300 group-hover:text-white transition duration-300">
                  {skill.name}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;
