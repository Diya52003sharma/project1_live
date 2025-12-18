import React from "react";

function Task4() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <form
        className="bg-white w-full max-w-sm p-6 rounded-xl shadow-md"
        aria-label="Login Form"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            className="w-full px-3 py-2 border rounded-md
                       focus:outline-none focus:ring-2
                       focus:ring-orange-500"
            placeholder="you@example.com"
          />
        </div>

        {/* Password */}
        <div className="mb-2">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            className="w-full px-3 py-2 border rounded-md
                       focus:outline-none focus:ring-2
                       focus:ring-orange-500"
            placeholder="••••••••"
          />
        </div>

        {/* Error Message (CSS only) */}
        {/* <p className="text-sm text-red-500 mb-4">
          Invalid email or password
        </p> */}

        {/* Submit Button */}
        <button
          type="submit"
         
          className="w-full bg-orange-600 text-white py-2 rounded-md
                     hover:opacity-50 ">
          Login
        </button>
      </form>

    </section>
  );
}

export default Task4;
