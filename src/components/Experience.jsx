function Experience() {
  return (
    <section id="experience" className="py-24 bg-black text-white">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Experience
        </h2>

        <div className="relative border-l-2 border-purple-800 pl-8">

          {/* Timeline Item */}
          <div className="mb-16 group relative">
            
            {/* Glow Dot */}
            <div className="absolute -left-5 top-2 w-4 h-4 bg-cyan-400 rounded-full shadow-lg shadow-cyan-500/50"></div>

            <div className="bg-white/5 backdrop-blur-md border border-purple-800 rounded-2xl p-8 hover:scale-105 transition duration-300 group-hover:border-cyan-400">

              <h3 className="text-2xl font-semibold text-cyan-400">
                Software Engineer — Digylax Pvt Ltd
              </h3>

              <p className="text-gray-400 mb-6">
                September 2024 – Present | Coimbatore, India
              </p>

              <ul className="space-y-3 text-gray-300">
                <li>⚡ Developed AI-based HRMS & CRM platforms</li>
                <li>⚡ Implemented RBAC, workflows, microservices</li>
                <li>⚡ Built Angular & React UI modules</li>
                <li>⚡ Integrated REST APIs & Apollo API</li>
                <li>⚡ Improved automation efficiency by 60%</li>
              </ul>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;
