import React,{ useEffect } from "react";
import hero from '../assets/hero.png';
import icon1 from '../assets/icon1.png';
import icon2 from '../assets/icon2.png';
import icon3 from '../assets/icon3.png';

import Aos from "aos";
import "aos/dist/aos.css"


const HeroSection = () => {
  useEffect(()=>{
    Aos.init();
  },[]);
  return (
    <>
      {/* Hero Section */}
      <div data-aos="fade-up" data-aos-duration="1500" className="relative w-full h-screen mt-15 bg-cover bg-center " style={{ backgroundImage: `url(${hero})` }}>
        {/* Overlay */}
        <div className="absolute inset-0  bg-opacity-40"></div>

        {/* Main Content */}
        <div className="relative z-10 text-white px-4 md:px-12 lg:px-24 py-28 md:py-36 max-w-screen-xl mx-auto lg:-ml-7">
          <p className="text-sm uppercase tracking-wide text-yellow-100 mb-3 flex items-center gap-2 -mt-15">
            <span className="material-icons text-yellow-100 text-4xl transform -rotate-75">eco</span> Top Rated
          </p>
          <h1 className="text-5xl md:text-7xl  font-light leading-tight mb-4 hero-font w-full max-w-none tracking-wider" >
            <span className="block">Garden &</span>
            <span className="block">Landscaping</span>
          </h1>

          <p className="text-base md:text-lg text-white font-semibold max-w-xl mb-6">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labor.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-green-600 cursor-pointer text-white  px-6 py-3 rounded shadow border border-transparent hover:border-white hover:bg-transparent transition">
             <a href="#"> OUR SERVICES</a>
            </button>
            <button className="border cursor-pointer border-white text-white px-6 py-3 rounded hover:bg-green-600 hover:border-transparent hover:text-white transition">
              <a href="#">
              BOOK NOW
              </a>
            </button>
          </div>
        </div>
      </div>

      {/* Features Section (Now Below Hero) */}
      <div className="w-[80%] bg-white shadow-xl  px-10 md:px-17 py-16 flex flex-col md:flex-row justify-between items-center gap-6 z-20 mx-auto relative md:-mt-30">
        <div className="flex items-start gap-4 max-w-sm">
          <div className="text-green-700 text-3xl"><img src={icon1}></img></div>
          <div>
            <h3 className="font-semibold text-lg mb-1">Expert Landscapers</h3>
            <p className="text-sm text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 max-w-900">
          <div className="text-green-700 text-3xl"><img src={icon2}></img></div>
          <div>
            <h3 className="font-semibold text-lg mb-1">Free Consultation</h3>
            <p className="text-sm text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 max-w-sm">
          <div className="text-green-700 text-3xl"><img src={icon3}></img></div>
          <div>
            <h3 className="font-semibold text-lg mb-1">Licensed Company</h3>
            <p className="text-sm text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
