"use client";

export default function Hero() {
  return (
    <section className="pt-32 pb-16 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
      {/* ===== LEFT COLUMN: Profile Photo ===== */}
      <div className="flex-shrink-0 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-xl border-4 border-white">
        <img
          src="/profilephoto.jpg" // 👉 place image in /public/profilephoto.jpg
          alt="Naveena Kodhati"
          width={300}
          height={300}
          className="object-cover w-full h-full"
        />
      </div>

      {/* ===== RIGHT COLUMN: Content ===== */}
      <div className="flex flex-col text-white text-center md:text-left text-gray-900 max-w-2xl">
        <h1 className="text-4xl md:text-3xl font-bold mb-4 leading-snug">
          I’m a <span className="text-blue-600">Frontend Developer</span> with
          over 4+ years of work experience.
        </h1>

        <p className="text-lg text-white-500 mb-4 leading-relaxed">
          Specializing in building user-centric, scalable, and high-performance
          web applications across <strong>FinTech</strong>,{" "}
          <strong>Healthcare</strong>, and <strong>EdTech</strong> domains. I
          craft accessible interfaces, optimize performance, and bring modern
          UI/UX to life.
        </p>

        <p className="text-white-400 mb-4">
          All things Frontend: JavaScript · React · Next.js · TypeScript · Redux
          · BootStrap · Tailwind · Design Systems · Responsive UIs · Secure &
          performant apps.
          <br />
          Yep, I do them all.
        </p>

        <p className="italic text-white-600 mb-8">
          Let’s build experiences that don’t just work — they inspire. ✨
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-3">
          <a
            href="/NaveenaKodhati_Resume.pdf"
            download
            className="bg-blue-600 text-white px-5 py-2 rounded-full text-md hover:bg-blue-700 transition"
          >
            Resume
          </a>
          <a
            href="mailto:naveenakodhati34@gmail.com"
            className="border border-blue-600 text-blue-600 px-5 py-2 rounded-full text-md hover:bg-blue-50 transition"
          >
            naveenakodhati34@gmail.com
          </a>
          <a
            href="https://github.com/naveenakodhati"
            target="__blank"
            className="border border-blue-600 text-blue-600 px-5 py-2 rounded-full text-md hover:bg-blue-50 transition"
          >
            https://github.com/naveenakodhati
          </a>
        </div>
      </div>
    </section>
  );
}
