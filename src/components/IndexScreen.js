import React from "react";
import { Link } from "react-router-dom";
import { IndexAbout } from "./IndexAbout";
import { IndexService } from "./IndexService";

export const IndexScreen = () => {
  return (
    <div>
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="text-center text-white px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to Index Screen
        </h1>
        <p className="text-lg md:text-xl mb-6">
          This is your landing page built with Tailwind CSS 🚀
        </p>
        <Link to='/explore'  className="bg-white text-blue-600 px-6 py-2 rounded-2xl shadow-lg hover:bg-gray-100 transition" >Explore</Link>
      </div>
    </div>
    <IndexAbout />
    <IndexService/>

    </div>
  );
};


