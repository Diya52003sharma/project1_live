import React, { useState } from "react";

function Task5() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* SIDEBAR */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-white shadow-lg
                    transform transition-transform
                    ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        aria-label="Sidebar"
      >
        <div className="p-4 text-xl font-bold border-b">
          Dashboard
        </div>

        <nav className="p-4 space-y-3">
          <a href="#" className="block hover:text-orange-600">Home</a>
          <a href="#" className="block hover:text-orange-600">Analytics</a>
          <a href="#" className="block hover:text-orange-600">Users</a>
          <a href="#" className="block hover:text-orange-600">Settings</a>
        </nav>
      </aside>

      {/* OVERLAY (mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* MAIN AREA */}
      <div className="flex-1 md:ml-64 flex flex-col">

        {/* HEADER */}
        <header className="sticky top-0 z-20 bg-white shadow px-4 py-3 flex items-center    justify-between">
          <button
            className="md:hidden w-6 h-4 flex flex-col justify-between"
            onClick={() => setOpen(true)}
            aria-label="Open sidebar"
          >
           <span className="h-0.5 bg-black rounded block"></span>
           <span className="h-0.5 bg-black rounded block"></span>
           <span className="h-0.5 bg-black rounded block"></span>
        
          </button>
          <h1 className="text-xl font-semibold">Welcome</h1>
          <div className="text-sm">User</div>
        </header>

        {/* CONTENT */}
        <main className="p-6 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">Card 1</div>
            <div className="bg-white p-6 rounded-xl shadow">Card 2</div>
            <div className="bg-white p-6 rounded-xl shadow">Card 3</div>
          </div>

          <div className="mt-6 bg-white p-6 rounded-xl shadow h-64">
            Main Content Area
          </div>
        </main>

      </div>
    </div>
  );
}

export default Task5;
