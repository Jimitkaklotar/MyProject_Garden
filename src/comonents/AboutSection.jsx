import React,{useEffect} from 'react';
import aboutimg1 from '../assets/aboutimg1.png';
import aboutimg2 from '../assets/aboutimg2.png';
import icon2 from '../assets/icon2.png';

import Aos from "aos";
import "aos/dist/aos.css"

const AboutSection = () => {
    useEffect(()=>{
          Aos.init();
        },[]);

    return (
        <section className="bg-[#f9f9f9] py-16 px-4 md:px-20" id="about">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">

                {/* Left Text Content */}
                <div className="md:w-1/2 text-center md:text-left" data-aos="fade-right" data-aos-duration="1500">
                    <div className="flex items-center justify-center md:justify-start gap-2 text-green-700 font-semibold text-lg mb-4" >
                        <div className="text-green-700 "><img src={icon2} className="w-6 h-6"></img></div> ABOUT
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif hero-font leading-tight mb-6">
                        Top Rated Garden & Landscaping Company
                    </h2>

                    <p className="text-gray-700 text-base leading-relaxed mb-6 font-sans">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.
                    </p>

                    <button className="bg-green-700 cursor-pointer text-white font-semibold px-6 py-2 rounded shadow-md hover:bg-green-800 transition">
                       <a href="#"> OUR COMPANY  </a> 
                    </button>
                </div>

                {/* Right Images */}
                <div className="md:w-1/2 flex flex-col sm:flex-row items-center sm:justify-center gap-6 sm:gap-4" >
                    <div className="relative">
                        <div className="relative cursor-pointer group w-36 sm:w-40 md:w-50 md:h-80 rounded shadow-xl "data-aos="fade-right" data-aos-duration="1500">
                            <img
                                src={aboutimg1}
                                alt="Vertical Pots"
                                className="w-full h-full object-cover transition-opacity duration-500"
                            />
                            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
                        </div>


                        {/* Rating Card */}
                        <div className="absolute left-1 bottom-1 sm:left-2 sm:bottom-2 md:-left-6 md:bottom-6 bg-white shadow-lg rounded px-3 py-2 flex items-center gap-2 w-max max-w-full">
                            <span className="material-icons text-yellow-500 text-base sm:text-xl">star</span>
                            <div>
                                <p className="text-sm sm:text-base font-semibold leading-none">4.95</p>
                                <p className="text-xs sm:text-sm text-gray-500 leading-none">Client Reviews</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative cursor-pointer group w-36 sm:w-40 md:w-50 md:h-80 rounded shadow-xl overflow-hidden mt-6 sm:mt-20" data-aos="fade-left" data-aos-duration="1500">
                        <img
                            src={aboutimg2}
                            alt="Wooden Plant Stand"
                            className="w-full h-full object-cover transition-opacity duration-500"
                        />

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;
