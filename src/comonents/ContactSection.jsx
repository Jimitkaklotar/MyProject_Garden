import React,{useEffect} from "react";
import map from '../assets/map.png';
import icon2 from '../assets/icon2.png';

import Aos from "aos";
import "aos/dist/aos.css"

 function ContactSection() {
       useEffect(()=>{
            Aos.init();
          },[]);

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-start px-4 py-16 "
    style={{ backgroundImage: `url(${map})` }} id="con" 
    >
        <div className="bg-white p-8 rounded shadow-lg max-w-md w-full ml-5 mr-auto" data-aos="fade-right" data-aos-duration="1500">
    <div className="flex items-center gap-2 mb-4">
      <div className="text-green-700 "><img src={icon2} className="w-6 h-6"></img></div>
      <h2 className="text-green-600 text-lg font-semibold">CONTACT</h2>
    </div>

    <p className="mb-4 text-sm">
      <strong>Garden:</strong> Paradise Road 70, Office 99,
      <br />
      Pacific Bay, New York City 10010
    </p>

    <ul className="text-sm space-y-3 mb-6 cursor-pointer">
      <li className="flex items-center gap-2 ">
        <span className="material-symbols-outlined text-green-600">mail</span>
        mail@guar.den
      </li>
      <li className="flex items-center gap-2">
        <span className="material-symbols-outlined text-green-600">call</span>
        +123 456 789
      </li>
      <li className="flex items-center gap-2">
        <span className="material-symbols-outlined text-green-600">smartphone</span>
        +987 654 321
      </li>
      <li className="flex items-center gap-2">
        <span className="material-symbols-outlined text-green-600">schedule</span>
        Monday – Friday / 9 to 5
      </li>
    </ul>

    <button className="bg-green-600 hover:bg-green-700 text-white w-40 py-2 cursor-pointer">
      <a href="#"> SEND MESSAGE  </a>
    </button>
  </div>
</div>

  
  );
}

export default ContactSection
