export default function Contact() {
  return (
    <section id="contact" className="text-white">
      <hr />
      <div className=" max-w-4xl mx-auto py-7 px-12 text-center">
        <h2 className="text-3xl font-semibold mb-6">Contact</h2>
        <p className="mb-8 text-lg">
          Interested in working together? Let's build something impactful.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="mailto:naveenakodhati34@gmail.com"
            className="bg-blue-600 text-white px-5 py-2 rounded-full text-md hover:bg-blue-700"
          >
            Email Me
          </a>
          <a
            href="https://www.linkedin.com/in/naveenank/"
            target="_blank"
            className="bg-gray-800 text-white px-5 py-2 rounded-full text-md hover:bg-gray-900"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/naveenak"
            target="_blank"
            className="bg-gray-100 text-gray-800 px-5 py-2 rounded-full text-md hover:bg-gray-200"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
