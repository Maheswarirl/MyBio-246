function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-black via-slate-900 to-purple-950 text-white pt-20">
      
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl w-full">
        
        {/* LEFT SIDE TEXT */}
        <div>
          <p className="text-purple-400 tracking-widest mb-4">
            HELLO THERE, I'M
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Velmurugan Rajendran
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
            Full Stack Developer ⚡
          </h2>

          <div className="flex flex-wrap gap-4">
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 transition duration-300 shadow-lg shadow-purple-700/40"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-purple-500 hover:bg-purple-700 hover:scale-105 transition duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-600 blur-2xl opacity-40"></div>

            <img
              src="profile.png"
              alt="profile"
              className="relative w-72 md:w-96 rounded-3xl border border-purple-500"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
