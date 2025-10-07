import React from "react";

export const IndexService = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h1>
      <p className="text-lg text-gray-600 mb-10 text-center max-w-2xl">
        We provide a variety of modern solutions to help your business grow and
        succeed. Explore our services below 🚀
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
          <div className="text-blue-600 text-3xl mb-4">🌐</div>
          <h2 className="text-xl font-semibold mb-2">Web Development</h2>
          <p className="text-gray-600">
            We build responsive and scalable web applications with MERN stack
            and Tailwind CSS.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
          <div className="text-green-600 text-3xl mb-4">📱</div>
          <h2 className="text-xl font-semibold mb-2">Mobile Apps</h2>
          <p className="text-gray-600">
            Cross-platform mobile applications using React Native for modern
            businesses.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
          <div className="text-purple-600 text-3xl mb-4">☁️</div>
          <h2 className="text-xl font-semibold mb-2">Cloud Solutions</h2>
          <p className="text-gray-600">
            Scalable cloud integration and hosting services with robust security
            and performance.
          </p>
        </div>
      </div>
    </div>
  );
};

