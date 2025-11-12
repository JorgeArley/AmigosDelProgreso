"use client";
import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Servicios", href: "#servicios" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Noticias", href: "#noticias" },
    { name: "Concursos", href: "#concursos" },
    { name: "Educación", href: "#educacion" },
  ];

  return (
    <nav className="w-full">
      <div className="flex items-center justify-center">
        <button
          className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="sr-only">Open main menu</span>
          <div className="space-y-1">
            <div
              className={`w-6 h-0.5 bg-black transform transition duration-300 ease-in-out ${
                isOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-black transition duration-300 ease-in-out ${
                isOpen ? "opacity-0" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-black transform transition duration-300 ease-in-out ${
                isOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            ></div>
          </div>
        </button>
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-black hover:text-gray-700 dark:hover:text-gray-300 px-3 py-2 rounded-md text-lg font-medium"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden mt-2 space-y-1 flex flex-col items-center">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block text-black dark:text-white hover:text-gray-700 dark:hover:text-gray-300 px-3 py-2 rounded-md text-lg font-medium"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
