import { useState , useEffect} from "react";
import faimag1 from '../assets/faimag1.png';
import faimg2 from '../assets/faimg2.png';
import icon2 from '../assets/icon2.png';

import Aos from "aos";
import "aos/dist/aos.css"

const faqs = [
  {
    question: "HOW TO REQUEST A SERVICE?",
    answer: "You can request a service via our contact form or by calling us.",
  },
  {
    question: "HOW MUCH WILL IT COST?",
    answer: "Pricing depends on the service and area. Contact us for a quote.",
  },
  {
    question: "DO YOU WARRANTY YOUR SERVICES?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(2);

    useEffect(()=>{
          Aos.init();
        },[]);

  return (
    <div className="bg-white p-10 flex flex-col md:flex-row gap-10 items-center justify-center " id="faq">
      {/* Left Images */}
      <div className="md:w-1/2 flex flex-col sm:flex-row items-center sm:justify-center gap-6 sm:gap-4">
        <div className="relative">
          <div className="relative cursor-pointer group w-36 sm:w-40 md:w-50 md:h-80 rounded shadow-xl overflow-hidden" data-aos="fade-right" data-aos-duration="1500">
            <img
              src={faimag1}
              alt="Vertical Pots"
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
          </div>


          {/* Rating Card */}
          <div className="absolute left-1 bottom-1 sm:left-2 sm:bottom-2 md:-left-6 md:bottom-6 bg-white shadow-lg rounded px-3 py-2 flex items-center gap-2 w-max max-w-full">
            <span className="material-icons text-yellow-500 text-xl"> thumb_up  </span>
            <div>
              <p className="text-sm sm:text-base font-semibold leading-none">4.95</p>
              <p className="text-xs sm:text-sm text-gray-500 leading-none">Client Reviews</p>
            </div>
          </div>
        </div>

        <div className="relative cursor-pointer group w-36 sm:w-40 md:w-50 md:h-80 rounded shadow-xl overflow-hidden mt-6 sm:mt-20" data-aos="fade-left" data-aos-duration="1500">
          <img
            src={faimg2}
            alt="Wooden Plant Stand"
            className="w-full h-full object-cover transition-opacity duration-500"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
        </div>

      </div>

      {/* FAQ Section */}
      <div className="max-w-md" data-aos="fade-left" data-aos-duration="1500">
        <div className="flex items-center gap-2 mb-2">
          <div className="text-green-700 "><img src={icon2} className="w-6 h-6"></img></div>
          <h2 className="text-green-600 text-3xl font-semibold">FAQS</h2>
        </div>

        <h3 className="text-3xl  mb-6 font-sans leading-tight hero-font w-full max-w-none tracking-wider">Full Service Garden & Landscaping</h3>

        {faqs.map((faq, idx) => (
          <div key={idx} className="mb-4 pb-2" >
            <div
              className="flex justify-between items-center cursor-pointer font-semibold text-sm"
              onClick={() => setOpenIndex(idx === openIndex ? null : idx)}
            >
              {faq.question}
              <span className="text-lg">
                {openIndex === idx ? "−" : "+"}
              </span>
            </div>
            {openIndex === idx && (
              <p className="text-sm mt-2 text-gray-600">{faq.answer}</p>
            )}
          </div>
        ))}

        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded mt-4 cursor-pointer">
         <a href="#"> EXPERTISE </a>
        </button>
      </div>
    </div>
  );
}
export default FAQSection
