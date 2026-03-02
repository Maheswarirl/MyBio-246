function Contact() {
  return (
    <section id="contact" className="py-24 bg-black text-white text-center">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Let’s Work Together 🚀
        </h2>

        <p className="text-gray-400 mb-12">
          Open to Software Engineer opportunities & collaboration.
        </p>

        <div className="flex flex-wrap justify-center gap-6">

          <a
            href="tel:+916374311672"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 transition duration-300 shadow-lg shadow-purple-700/40"
          >
            📞 Call Me
          </a>

          <a
            href="mailto:velmuruganrajendran1@gmail.com"
            className="px-8 py-3 rounded-full border border-purple-500 hover:bg-purple-600 transition duration-300"
          >
            📧 Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/velmurugan-raj14/"
            target="_blank"
            className="px-8 py-3 rounded-full border border-cyan-400 hover:bg-cyan-500 hover:text-black transition duration-300"
          >
            💼 LinkedIn
          </a>

          <a
            href="https://wa.me/916374311672"
            target="_blank"
            className="px-8 py-3 rounded-full border border-green-500 hover:bg-green-500 hover:text-black transition duration-300"
          >
            💬 WhatsApp
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
