import React from "react";

export const Explore = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Explore</h1>
      <p className="text-lg text-gray-600 mb-8">
        Discover new features, content, and ideas here ✨
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Feature 1</h2>
          <p className="text-gray-600">Learn about our first feature.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Feature 2</h2>
          <p className="text-gray-600">Explore the second feature now.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Feature 3</h2>
          <p className="text-gray-600">Check out our third feature.</p>
        </div>
      </div>
    </div>
  );
};

