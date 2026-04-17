import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import img1 from '../../assets/logo (2).png';

export default function Footer() {
  return (
    <footer className="bg-[#f9f9f9] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
                <img src={img1} alt="Logo" className="w-40 h-10" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition shadow-lg shadow-orange-100">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center hover:bg-orange-500 hover:text-white transition">
                <FaInstagram size={14} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center hover:bg-orange-500 hover:text-white transition">
                <FaTwitter size={14} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center hover:bg-orange-500 hover:text-white transition">
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-6">Opening Restaurant</h4>
            <ul className="text-gray-500 text-sm space-y-4">
              <li>Sa - We: 09:00am - 10:00pm</li>
              <li>Thursday: 09:00am - 05:00pm</li>
              <li className="text-orange-500 font-medium">Friday: Closed</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-6">User Link</h4>
            <ul className="text-gray-500 text-sm space-y-4">
              <li className="hover:text-orange-500 cursor-pointer transition">About Us</li>
              <li className="hover:text-orange-500 cursor-pointer transition">Contact Us</li>
              <li className="hover:text-orange-500 cursor-pointer transition">Order Delivery</li>
              <li className="hover:text-orange-500 cursor-pointer transition">Payment & Tax</li>
              <li className="hover:text-orange-500 cursor-pointer transition">Terms of Services</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-6">Contact Us</h4>
            <ul className="text-gray-500 text-sm space-y-4 mb-8">
              <li>543 Country Club Ave, NC 27587, London, UK</li>
              <li className="font-bold text-gray-800">+1259 6541120</li>
            </ul>
            <div className="flex bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 p-1">
              <input 
                type="email" 
                placeholder="Enter your email..." 
                className="flex-1 px-4 py-2 outline-none text-xs"
              />
              <button className="bg-orange-500 text-white p-3 rounded-lg hover:bg-orange-600 transition">
                <span className="block rotate-[-45deg]">→</span>
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-gray-400 text-sm font-medium">
            Copyrights© 2021 Food Bill All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

