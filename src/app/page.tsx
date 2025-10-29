import Navbar from " /components/Navbar";
import Hero from " /components/Hero";
import About from " /components/About";
import Projects from " /components/Project";
import Skills from " /components/Skills";
import Certifications from " /components/Certificates";
import Contact from " /components/Contacts";

export default function Home() {
  return (
    <main className="relative min-h-screen text-gray-900 overflow-hidden">
      {/* 🔹 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 🔸 Overlay (Optional: gives better text visibility) */}
      <div className="absolute inset-0 bg-black/40" />

      {/* 🔸 Main Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
        <footer className="py-6 text-center text-sm text-gray-100 border-t border-gray-200/40">
          © {new Date().getFullYear()} Naveena Kodhati. All Rights Reserved.
        </footer>
      </div>
    </main>
  );
}
