import React from "react";

function Task2() {
  return (
    <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">

        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* LEFT CONTENT */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Build Modern <br /> Web Experiences
            </h1>

            <p className="mt-4 text-lg text-orange-100">
              Learn HTML, CSS, Tailwind and React with real interview-ready
              projects.
            </p>

            <div className="mt-6">
              <button
                className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold
                           hover:bg-orange-100 focus:outline-none focus:ring-2
                           focus:ring-white"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1">
            <div className="w-full h-64 md:h-80 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-xl">Hero Image</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Task2;
