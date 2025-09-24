import React from "react";
import logo from "../assets/react.svg";
import { Link } from "react-router";
const Navber = () => {
  return (
    <div className="bg-[#faf5e1] shadow-md">
      <nav className="max-w-6xl flex-col items-start sm:flex-row mx-auto px-4 sm:px-6 py-3 lg:px-8 flex sm:items-center justify-between">
        {/* Logo */}
        <div className="text-orange-500 font-bold text-xl">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="Logo" className="w-8 h-8" />
            <span className="text-orange-500 font-bold text-lg">
              TaskManager
            </span>
          </div>
        </div>

        {/* Menu */}
        <ul className="flex  w-full sm:w-0 justify-around sm:justify-end  my-4  md:flex space-x-6 text-gray-700 font-medium">
          <Link to="mainlayout" className="hover:text-orange-500 cursor-pointer transition-colors duration-300">
            Home
          </Link>
          <Link to="about" className="hover:text-orange-500 cursor-pointer transition-colors duration-300">
            About
          </Link>
          <Link to="tasks" className="hover:text-orange-500 cursor-pointer transition-colors duration-300">
            Tasks
          </Link>
          <Link to="completed" className="hover:text-orange-500 cursor-pointer transition-colors duration-300">
            Completed
          </Link>
        </ul>
      </nav>
    </div>
  );
};

export default Navber;
