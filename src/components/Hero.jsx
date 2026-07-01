import React from 'react';
import profile from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section className="min-h-screen bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center px-5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-5xl font-bold mb-4">Hi, I'm Fasiha</h2>

          <p className="text-gray-300 text-lg mb-6">
            Frontend Developer passionate about creating modern, responsive and user-friendly web applications using React and Tailwind CSS.
          </p>

          <div className="relative inline-block group">
            <button className="bg-cyan-500 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-600 transition">
              Contact Me
            </button>

            <div className="absolute hidden group-hover:block bg-white text-black p-4 rounded-lg shadow-xl w-72 top-14 left-0">
              <p className="mb-2">📞 +92 300 1234567</p>
              <p className="mb-2">✉️ fasiha@example.com</p>
              <a
                href="https://linkedin.com/in/fasiha"
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src={profile}
            alt="Profile"
            className="w-80 h-80 rounded-full object-cover border-4 border-cyan-500 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;