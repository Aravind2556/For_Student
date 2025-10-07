import React from "react";
import { useNavigate } from "react-router-dom";

export const IndexAbout = () => {
  const navigate = useNavigate()

  function handleSubmit(){
    window.location.href = '/service'
  }

  const handleClick = () => {
     navigate('/home')
  }



  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-4xl bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
          About Us
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-6 text-center">
          Welcome to our platform! 🚀 We are dedicated to building modern,
          user-friendly applications using the MERN stack and Tailwind CSS.
          Our goal is to make development faster, easier, and more beautiful.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold text-blue-600 mb-2">
              Our Mission
            </h2>
            <p className="text-gray-700">
              To create powerful digital solutions that simplify everyday life
              and empower businesses.
            </p>
          </div>
          <div className="bg-purple-50 p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold text-purple-600 mb-2">
              Our Vision
            </h2>
            <p className="text-gray-700">
              To be a leading platform for innovative, scalable, and efficient
              web applications worldwide.
            </p>
          </div>
        </div>
        <button onClick={()=>window.location.href='/contact'} className="bg-red-500 px-5 py-2 flex justify-center items-center">Contact</button>
        <button onClick={()=>navigate('/about')} className="bg-blue-500 px-5 py-2 flex justify-center items-center">About</button>
        <button onClick={handleSubmit} className="bg-yellow-500 px-5 py-2 flex justify-center items-center">Service</button>
        <button onClick={handleClick} className="bg-lime-500 px-5 py-2 flex justify-center items-center">Home</button>
      </div>
    </div>
  );
};

