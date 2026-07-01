import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-cyan-400">
        My Portfolio
      </h1>

      <ul className="flex gap-6">
        <li>
          <a href="#" className="hover:text-cyan-400">
            Home
          </a>
        </li>

        <li>
          <a href="#about" className="hover:text-cyan-400">
            About
          </a>
        </li>

        <li>
          <a href="#contact" className="hover:text-cyan-400">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;