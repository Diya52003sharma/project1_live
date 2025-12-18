import React, { useState } from "react";

function Task1() {
  const [open, setOpen] = useState(false);

  return (
    <>

      <nav
        className="sticky top-0 z-50 bg-orange-600 text-white px-4 py-3"
        aria-label="Main Navigation"
      >
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="text-2xl font-bold">
            LOGO
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 text-lg">
            <a href="#" className="hover:underline">Home</a>
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Services</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden text-2xl w-8 h-6 flex flex-col justify-between"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
                <span className="h-1 bg-black rounded"></span>
                <span className="h-1 bg-black rounded"></span>
                <span className="h-1 bg-black rounded"></span>

          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-4 flex flex-col gap-3 text-lg">
            <a href="#" className="hover:underline">Home</a>
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Services</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>
        )}
      </nav>
    </>
  );
}

export default Task1;
