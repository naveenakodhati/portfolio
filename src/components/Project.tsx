import { projects } from " /lib/data";

export default function Projects() {
  return (
    <section id="projects" className="text-white py-16 ">
      <hr></hr>
      <div className="max-w-6xl mx-auto mt-5 px-4">
        <h2 className="text-3xl font-semibold mb-10 text-center">Projects</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-white border rounded-lg p-4 shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl text-black font-semibold mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">{p.tech}</p>
              <p className="mb-4 text-gray-800">{p.desc}</p>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
