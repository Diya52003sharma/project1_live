import React from "react";

function Task3() {
  const cards = [
    {
      title: "HTML",
      desc: "Learn semantic HTML and accessibility best practices."
    },
    {
      title: "CSS",
      desc: "Master layouts, flexbox, grid and animations."
    },
    {
      title: "Tailwind",
      desc: "Build fast, responsive UIs using utility-first CSS."
    }
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-3xl font-bold text-center mb-10">
          Our Courses
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col
                         hover:shadow-xl transition-shadow"
            >
              {/* Image */}
              <div className="h-40 bg-orange-200 rounded-lg mb-4
                              flex items-center justify-center">
                <span className="text-lg font-semibold">Image</span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-2">
                {card.title}
              </h3>

              <p className="text-gray-600 flex-grow">
                {card.desc}
              </p>

              {/* Button */}
              <button
                className="mt-4 bg-orange-600 text-white py-2 rounded-lg
                           hover:bg-orange-700 focus:outline-none
                           focus:ring-2 focus:ring-orange-400"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Task3;
