import React from 'react';
import img1 from '../../assets/logo (2).png';

export default function Header() {
  return (
    <nav className="flex items-center justify-between px-10 py-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-2">
        <img src={img1} alt="Logo" className="w-full h-10" />
      </div>
      <div className="hidden md:flex items-center gap-8 font-medium">
        <a href="#" className="text-orange-500">Home</a>
        <a href="#" className="hover:text-orange-500 transition">How to work</a>
        <a href="#" className="hover:text-orange-500 transition">Services</a>
        <a href="#" className="hover:text-orange-500 transition">Product</a>
        <a href="#" className="hover:text-orange-500 transition">Contact</a>
        <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition">
          Register
        </button>
      </div>
    </nav>
  );
};
