function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-black to-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div className="bg-white/5 backdrop-blur-lg border border-purple-800 rounded-3xl p-10 hover:scale-105 transition duration-300">

            <p className="text-gray-300 leading-8 mb-6">
              I’m a passionate Full Stack Software Engineer with 1.6+ years of
              experience building scalable enterprise applications using
              <span className="text-cyan-400"> Java, Spring Boot, Angular & React</span>.
            </p>

            <p className="text-gray-300 leading-8 mb-6">
              Strong foundation in
              <span className="text-purple-400"> Data Structures & Algorithms</span>
              with 1700+ LeetCode problems solved.
            </p>

            <p className="text-gray-300 leading-8">
              I enjoy building clean architecture systems, solving production
              issues, and delivering performance-optimized solutions.
            </p>

          </div>

          {/* RIGHT HIGHLIGHT BOX */}
          <div className="space-y-6">

            <div className="bg-white/5 backdrop-blur-lg border border-purple-800 rounded-2xl p-6 hover:border-cyan-400 transition">
              ⚡ 1.6+ Years Industry Experience
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-purple-800 rounded-2xl p-6 hover:border-cyan-400 transition">
              🚀 Full Stack Development (Frontend + Backend)
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-purple-800 rounded-2xl p-6 hover:border-cyan-400 transition">
              🧠 Strong Problem Solving & Debugging
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-purple-800 rounded-2xl p-6 hover:border-cyan-400 transition">
              🔥 AI-based HRMS & CRM Development
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
