"use client";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full py-4 fixed top-0 bg-white z-50">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <Link
          href="/"
          className="text-xl font-bold flex flex-row items-center space-x-2"
        >
          <img src="/favicon.ico" alt="Favicon" width={60} height={60} />
          <a href="/" className="">
            Naveena
          </a>
        </Link>
        <div className="space-x-6">
          <a href="#about" className="hover:text-blue-600">
            About
          </a>
          <a href="#projects" className="hover:text-blue-600">
            Projects
          </a>
          <a href="#skills" className="hover:text-blue-600">
            Skills
          </a>
          <a href="#certifications" className="hover:text-blue-600">
            Certifications
          </a>
          <a href="#contact" className="hover:text-blue-600">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
