import React, { useState,useEffect } from 'react';
import p1 from '../assets/p1.png';
import p2 from '../assets/p2.jpg';
import p3 from '../assets/p3.png';
import icon2 from '../assets/icon2.png';

import Aos from "aos";
import "aos/dist/aos.css"

const testimonials = [
  {
    stars: 5,
    text: 'Velit aliquet sagittis id consectetur purusut faucibus. Nulla malesuada pellentesque elit eget gravida cum sociis. Arcu ac tortor dignissim convallis aenean et tortor atrisus.',
    name: 'MIKE CO',
    platform: 'facebook',
    image: p1,
  },
  {
    stars: 5,
    text: 'Velit aliquet sagittis id consectetur purusut faucibus. Nulla malesuada pellentesque elit eget gravida cum sociis. Arcu ac tortor dignissim convallis aenean et tortor atrisus.',
    name: 'MIKE CO',
    platform: 'google',
    image: p2,
  },
  {
    stars: 5,
    text: 'Velit aliquet sagittis id consectetur purusut faucibus. Nulla malesuada pellentesque elit eget gravida cum sociis. Arcu ac tortor dignissim convallis aenean et tortor atrisus.',
    name: 'MIKE CO',
    platform: 'twitter',
    image: p3,
  },
  {
    stars: 5,
    text: 'Additional testimonial slide...',
    name: 'MIKE CO',
    platform: 'linkedin',
    image: p1,
  },
  {
    stars: 5,
    text: 'Another additional testimonial...',
    name: 'MIKE CO',
    platform: 'instagram',
    image: p2,
  },
  {
    stars: 5,
    text: 'Last extra testimonial...',
    name: 'MIKE CO',
    platform: 'youtube',
    image: p3,
  },
   {
    stars: 5,
    text: 'Velit aliquet sagittis id consectetur purusut faucibus. Nulla malesuada pellentesque..',
    name: 'MIKE CO',
    platform: 'facebook',
    image: p1,
  },
  {
    stars: 5,
    text: 'Velit aliquet sagittis id consectetur purusut faucibus. Nulla malesuada...',
    name: 'MIKE CO',
    platform: 'google',
    image: p2,
  },
  {
    stars: 5,
    text: 'Velit aliquet sagittis id consectetur purusut faucibus.',
    name: 'MIKE CO',
    platform: 'twitter',
    image: p3,
  },
  
];

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [];
  for (let i = 0; i < testimonials.length; i += 3) {
    slides.push(testimonials.slice(i, i + 3));
  }

   useEffect(()=>{
        Aos.init();
      },[]);

  return (
    <section className="py-16 px-4 text-center " id='testimonials'>
      <p className="text-green-600 font-medium uppercase tracking-widest mb-2 flex justify-center items-center gap-2 ">
        <div className="text-green-700 "><img src={icon2} className="w-6 h-6"></img></div> 
         REVIEWS
      </p>
      <h2 className="text-4xl font-serif mb-4 hero-font">Testimonials</h2>
      <p className="max-w-2xl mx-auto text-gray-600 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <p className="text-green-600 font-semibold cursor-pointer hover:underline mb-12"><a href='#'> › ALL REVIEWS </a></p>

      <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto transition-all duration-300">
        {slides[currentSlide].map((item, index) => (
          <div key={index} className="bg-gray-100 p-6 rounded-md shadow-sm text-left cursor-pointer"  data-aos="zoom-in" data-aos-duration="1500">
            <div className="text-yellow-500 mb-4">
              {'★'.repeat(item.stars)}
            </div>
            <p className="text-gray-700 mb-6">{item.text}</p>
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-500">{item.platform}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-10 space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              index === currentSlide ? 'bg-green-600' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
