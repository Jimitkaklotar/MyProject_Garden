import React,{useEffect} from 'react';
import stateimg from '../assets/stateimg.png';

import Aos from "aos";
import "aos/dist/aos.css"

const StatsSection = () => {
  useEffect(()=>{
            Aos.init();
          },[]);
  return (
    
    <section
      className="bg-cover bg-center text-white py-16"
    style={{ backgroundImage: `url(${stateimg})` }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 mt-2 gap-8 text-center" data-aos="fade-up" data-aos-duration="1500">
          <div>
            <h2 className="text-5xl font-bold">25</h2>
            <p className="mt-2 tracking-widest text-sm">LANDSCAPERS</p>
          </div>
          <div>
            <h2 className="text-5xl font-bold">75</h2>
            <p className="mt-2 tracking-widest text-sm">CLIENTS</p>
          </div>
          <div>
            <h2 className="text-5xl font-bold">45</h2>
            <p className="mt-2 tracking-widest text-sm">EQUIPMENT</p>
          </div>
          <div>
            <h2 className="text-5xl font-bold">15</h2>
            <p className="mt-2 tracking-widest text-sm">EXPERIENCE</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
