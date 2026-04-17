import React from 'react'
import { FaFacebookF,FaArrowLeft, FaArrowRight,FaStar,FaGooglePlay, FaApple, FaInstagram,FaUtensils, FaAppleAlt, FaTruck, FaTwitter, FaLinkedinIn, FaRegClock, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import img1 from '../../assets/image (11).png'; 
import img2 from '../../assets/image (12).png'; 
import img3 from '../../assets/screen.png'; 
import img4 from '../../assets/hamburger-veggie-burger-take-out-fast-food-kebab-delicious-beef-burger-695bdb4c987243b9c11340e4fd3cec41.png'; 
import img5 from '../../assets/lebanese-cuisine-pita-tzatziki-falafel-shawarma-mediterranean-bdbe7ab511e36f378d7bcbee34ff1608.png'; 
import img6 from '../../assets/aeKgZITwum (1) 1.png'

import img7 from '../../assets/image (13).png'
import img8 from '../../assets/image (14).png'
import img9 from '../../assets/image (15).png'
import img10 from '../../assets/image (16).png'
import img11 from '../../assets/image (14).png'
import img12 from '../../assets/image (13).png'
import { RiArrowRightSLine, RiMapPin2Line, RiTimeLine } from 'react-icons/ri';


export default function Content() {
  return (
   <>
   <section className="max-w-9xl mx-auto">

<section className="max-w-7xl  mx-auto px-6 md:px-10 pt-20 pb-28 flex flex-col md:flex-row items-center relative overflow-hidden">

  <div className="md:w-1/2 z-10">
    <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900">
      You Can Eat <br />
      Any Tasty <br />
      Food You Like.
    </h1>

    <p className="text-gray-500 max-w-md mb-8 leading-relaxed">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
      incididunt ut labore et dolore magna aliqua.
    </p>

    <button className="bg-orange-500 text-white flex items-center gap-4 px-7 py-3 rounded-full font-semibold shadow-md hover:bg-orange-600 transition mb-10">
      Get Started
      <span className="bg-white text-orange-500 rounded-full w-7 h-7 flex items-center justify-center text-sm">
        →
      </span>
    </button>

    <div className="flex gap-4">
      {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, i) => (
        <a key={i} className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center hover:bg-orange-500 hover:text-white transition">
          <Icon size={14} />
        </a>
      ))}
    </div>
  </div>


<div className="md:w-1/2 relative flex justify-center items-center mt-16 md:mt-0">

<div className="absolute w-[750px] h-[750px] bg-[#111] right-[-200px] top-[-100px] z-0 rounded-[60%_0%_0%_60%]"></div>
  <img 
    src={img1}
    className="relative z-10 w-[580px] md:w-[800px] object-contain"
  />

</div>
</section>
      <section className="max-w-5xl mx-auto px-6 -mt-16 relative z-20 pb-10">
        <div className="bg-white shadow-2xl rounded-[40px] flex flex-col md:flex-row py-10 px-4 border border-gray-50">
          
          <div className="flex-1 flex flex-col items-center text-center px-6 md:border-r border-gray-100 py-4 md:py-0">
            <div className="bg-orange-500 p-4 rounded-full text-white mb-4 shadow-md shadow-orange-200">
              <FaRegClock />
            </div>
            <h4 className="font-bold text-gray-800 mb-1">Today 10:00am - 09:00pm</h4>
            <p className="text-sm text-gray-400 font-medium">Working Time</p>
          </div>

          <div className="flex-1 flex flex-col items-center text-center px-6 md:border-r border-gray-100 py-4 md:py-0">
            <div className="bg-orange-500 p-4 rounded-full text-white mb-4 shadow-md shadow-orange-200">
              <FaMapMarkerAlt />
            </div>
            <h4 className="font-bold text-gray-800 mb-1">Washington, D.C., DC, USA</h4>
            <p className="text-sm text-gray-400 font-medium">Our Location</p>
          </div>

          <div className="flex-1 flex flex-col items-center text-center px-6 py-4 md:py-0">
            <div className="bg-orange-500 p-4 rounded-full text-white mb-4 shadow-md shadow-orange-200">
              <FaPhoneAlt />
            </div>
            <h4 className="font-bold text-gray-800 mb-1">+17602781253</h4>
            <p className="text-sm text-gray-400 font-medium">Call Online</p>
          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-10 py-20 flex flex-col md:flex-row items-center gap-16">
      
      <div className="md:w-1/2">
        <img 
          src={img2} 
          alt="Sushi with chopsticks" 
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="md:w-1/2">
        <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
          How to work
        </span>
        <h2 className="text-5xl font-extrabold text-gray-900 mt-4 mb-6 leading-tight">
          Food Is An Important Part Of <br />
          A Balanced Diet.
        </h2>
        <p className="text-gray-500 leading-relaxed mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
          exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute 
          irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
          pariatur.
        </p>
        
        <button className="bg-orange-500 text-white flex items-center gap-4 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-orange-600 transition group">
          Learn More 
          <span className="bg-white text-orange-500 rounded-full w-6 h-6 flex items-center justify-center group-hover:translate-x-1 transition">
            →
          </span>
        </button>
      </div>

    </section>

    <section className="max-w-7xl mx-auto px-10 py-20 text-center">
      <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
        Services
      </span>
      <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-16">
        Why Choose Our Favorite Food
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="bg-white p-10 shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-tl-[80px] rounded-br-[80px] border border-gray-50 flex flex-col items-center">
          <div className="w-16 h-16 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-6 text-2xl">
            <FaUtensils />
          </div>
          <h3 className="text-xl font-bold mb-4 text-gray-800">Qualityfull Food</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born.
          </p>
        </div>

        <div className="bg-white p-10 shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-tl-[80px] rounded-br-[80px] border border-gray-50 flex flex-col items-center scale-105 z-10">
          <div className="w-16 h-16 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-6 text-2xl">
            <FaAppleAlt />
          </div>
          <h3 className="text-xl font-bold mb-4 text-gray-800">Healthy Food</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born.
          </p>
        </div>

        <div className="bg-white p-10 shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-tl-[80px] rounded-br-[80px] border border-gray-50 flex flex-col items-center">
          <div className="w-16 h-16 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-6 text-2xl">
            <FaTruck />
          </div>
          <h3 className="text-xl font-bold mb-4 text-gray-800">Fast Delivery</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born.
          </p>
        </div>

      </div>
    </section>

    <section className="max-w-7xl mx-auto px-10 py-20 text-center">
      <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
        Product
      </span>
      <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-12">
        Most Popular Items
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
        
        <div className="bg-white shadow-lg rounded-[30px] overflow-hidden flex flex-col items-start p-2">
          <img 
            src={img7} 
            alt="Gyro Sandwich" 
            className="w-full h-64 object-cover rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[100px]"
          />
          <div className="p-6 w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Gyro Sandwhich</h3>
              <div className="flex items-center text-orange-500 text-sm">
                <FaStar className="mr-1" />
                <span className="font-bold">4.7</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-orange-600 transition">
                Add To Card
              </button>
              <span className="text-xl font-black text-gray-900">$350</span>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-[30px] overflow-hidden flex flex-col items-start p-2">
          <img 
            src={img8} 
            alt="Enchilada" 
            className="w-full h-64 object-cover rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[100px]"
          />
          <div className="p-6 w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Enchilada</h3>
              <div className="flex items-center text-orange-500 text-sm">
                <FaStar className="mr-1" />
                <span className="font-bold">4.7</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-orange-600 transition">
                Add To Card
              </button>
              <span className="text-xl font-black text-gray-900">$390</span>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-[30px] overflow-hidden flex flex-col items-start p-2">
          <img 
            src={img9} 
            alt="Green Beans" 
            className="w-full h-64 object-cover rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[100px]"
          />
          <div className="p-6 w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Green Beans</h3>
              <div className="flex items-center text-orange-500 text-sm">
                <FaStar className="mr-1" />
                <span className="font-bold">4.9</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-orange-600 transition">
                Add To Card
              </button>
              <span className="text-xl font-black text-gray-900">$230</span>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-[30px] overflow-hidden flex flex-col items-start p-2">
          <img 
            src={img10} 
            alt="Green Beans" 
            className="w-full h-64 object-cover rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[100px]"
          />
          <div className="p-6 w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Green Beans</h3>
              <div className="flex items-center text-orange-500 text-sm">
                <FaStar className="mr-1" />
                <span className="font-bold">4.9</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-orange-600 transition">
                Add To Card
              </button>
              <span className="text-xl font-black text-gray-900">$230</span>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-[30px] overflow-hidden flex flex-col items-start p-2">
          <img 
            src={img11} 
            alt="Green Beans" 
            className="w-full h-64 object-cover rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[100px]"
          />
          <div className="p-6 w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Green Beans</h3>
              <div className="flex items-center text-orange-500 text-sm">
                <FaStar className="mr-1" />
                <span className="font-bold">4.9</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-orange-600 transition">
                Add To Card
              </button>
              <span className="text-xl font-black text-gray-900">$230</span>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-[30px] overflow-hidden flex flex-col items-start p-2">
          <img 
            src={img12} 
            alt="Green Beans" 
            className="w-full h-64 object-cover rounded-tl-[30px] rounded-tr-[30px] rounded-bl-[100px]"
          />
          <div className="p-6 w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Green Beans</h3>
              <div className="flex items-center text-orange-500 text-sm">
                <FaStar className="mr-1" />
                <span className="font-bold">4.9</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-orange-600 transition">
                Add To Card
              </button>
              <span className="text-xl font-black text-gray-900">$230</span>
            </div>
          </div>
        </div>

      </div>

      <button className="bg-orange-500 text-white flex items-center gap-4 px-10 py-4 rounded-full font-bold shadow-lg hover:bg-orange-600 transition mx-auto group">
        See More Product
        <span className="bg-white text-orange-500 rounded-full w-6 h-6 flex items-center justify-center group-hover:translate-x-1 transition">
          →
        </span>
      </button>
    </section>

    <section className="max-w-7xl mx-auto px-10 py-20">
      <div className="bg-[#111] rounded-[50px] h-90 overflow-hidden flex flex-col md:flex-row items-center relative p-10 md:p-20">
        
        <div className="md:w-1/2 z-10 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-10 leading-tight">
            Simple Way To <br />
            Order Your Foods
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#" className="bg-white text-black flex items-center gap-3 px-6 py-3 rounded-xl hover:bg-gray-100 transition shadow-lg">
              <FaGooglePlay className="text-3xl" />
              <div className="text-left">
                <p className="text-[10px] uppercase leading-none">Get it on</p>
                <p className="text-lg font-bold leading-none mt-1">Google Play</p>
              </div>
            </a>

            <a href="#" className="bg-white text-black flex absolute items-center gap-3 px-6 py-3 rounded-xl hover:bg-gray-100 transition shadow-lg">
              <FaApple className="text-3xl" />
              <div className="text-left">
                <p className="text-[10px] uppercase leading-none">Download on the</p>
                <p className="text-lg font-bold leading-none mt-1">Apple Store</p>
              </div>
            </a>
          </div>
        </div>

    <div className="md:w-1/2 mt-16 md:mt-0 relative flex justify-center">
  <img 
    src={img3}
    alt="App Mockup" 
    className="w-full max-w-[550px] object-contain absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
  />
  
 
</div>

      </div>
    </section>

    <section className="max-w-7xl mx-auto px-10 py-24 flex flex-col md:flex-row items-center gap-16">
      
      <div className="md:w-1/2">
        <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
          Testimonials
        </span>
        <h2 className="text-5xl font-extrabold text-gray-900 mt-4 mb-12">
          Our Happy Client Says
        </h2>

        <div className="flex items-center gap-4 mb-6">
          <img 
            src={img6} 
            alt="Client" 
            className="w-14 h-14 rounded-full object-cover"
          />
          <div>
            <h4 className="font-bold text-gray-900">Williams Johon</h4>
            <p className="text-sm text-gray-400">CEO & Co-Founder</p>
          </div>
        </div>

        <p className="text-gray-500 italic leading-relaxed mb-10 max-w-lg">
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
          exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        </p>

        <div className="flex gap-4">
          <button className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white transition">
            <FaArrowLeft />
          </button>
          <button className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-200 hover:bg-orange-600 transition">
            <FaArrowRight />
          </button>
        </div>
      </div>

      <div className="md:w-1/2 flex justify-center">
        <img 
          src={img5} 
          alt="Happy Client Meal" 
          className="w-full max-w-[500px] drop-shadow-2xl"
        />
      </div>

    </section>

    <section className="max-w-7xl mx-auto px-10 py-20">
      <div className="bg-[#111] rounded-[40px] flex flex-col md:flex-row items-center p-10 md:p-16 relative overflow-hidden">
        
        <div className="md:w-1/3 flex relative justify-center z-10">
          <img 
            src={img4} 
            alt="Big Burger" 
            className="w-full  max-w-[400px] "
          />
        </div>

        <div className="md:w-1/2 z-10 text-center md:text-left mt-10 md:mt-0">
          <h2 className="text-4xl font-extrabold text-white mb-6">
            Subcribe To Our Newsletter
          </h2>
          <p className="text-gray-400 mb-10 max-w-md">
            Email subscription is an opportunity to recevie an interting newsletter 
            from a website, once a user fills in the subscription from on a website.
          </p>

          <div className="flex bg-white p-2 rounded-2xl max-w-lg mx-auto md:mx-0 shadow-xl">
            <input 
              type="email" 
              placeholder="Type your email..." 
              className="flex-1 px-4 py-2 outline-none text-gray-800"
            />
            <button className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition uppercase text-sm">
              Subcribe
            </button>
          </div>
        </div>

      </div>
    </section>
    </section>
    </>
  );
}

