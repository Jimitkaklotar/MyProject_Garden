import React,{useEffect} from "react";
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';

import Aos from "aos";
import "aos/dist/aos.css"


const services = [
  {
    title: "Hedge Trimming",
    image: img1,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    link: "#",
  },
  {
    title: "Floral Design",
    image: img2,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    link: "#",
  },
  {
    title: "Planting Removal",
    image: img3,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    link: "#",
  },
];

export default function Services() {
  useEffect(()=>{
      Aos.init();
    },[]);

  return (
    <section className="text-center px-4 py-12 bg-white lg:mx-15" id="services">
      <div className="max-w-7xl mx-auto cursor-pointer">
        <h2 className="text-4xl font-serif font-semibold mb-2 hero-font">Our Services</h2>
        <p className="text-gray-700 max-w-2xl mx-auto mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <a href="#" className="text-green-700 font-semibold mb-10 inline-block">
          <span className="mr-1">&gt;</span> ALL SERVICES
        </a>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div key={index} className="text-center">
              <div className="relative group w-full h-64 rounded shadow-lg overflow-hidden"  data-aos="zoom-in" data-aos-duration="2000">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
              </div>

              <h3 className="mt-4 text-xl font-serif text-green-700 hero-font">
                {service.title}
              </h3>
              <p className="mt-2 text-gray-800 text-sm px-4">
                {service.description}
              </p>
              <a
                href={service.link}
                className="mt-2 inline-block text-green-700 font-semibold"
              >
                LEARN MORE
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>

  );
}


