function Navbar() {
  return (
    <nav className="fixed w-full backdrop-blur-md bg-black/40 border-b border-purple-800 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        
        <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Velmurugan R
        </h1>

        <div className="space-x-6 hidden md:block text-gray-300">
          <a href="#about" className="hover:text-cyan-400 transition">About</a>
          <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
          <a href="#experience" className="hover:text-cyan-400 transition">Experience</a>
          <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
          <a href="#contact" className="px-4 py-2 border border-purple-500 rounded-full hover:bg-purple-600 transition">
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
