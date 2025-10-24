'use client'
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { FaQuoteLeft } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const CEOComponent = () => {
  const ceoRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      ceoRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ceoRef.current,
          start: "top 80%",
        },
      }
    );
  }, { scope: ceoRef });

  return (
    <section
      ref={ceoRef}
      className="flex flex-col md:flex-row items-center gap-8 bg-white shadow-xl rounded-2xl px-6 md:px-10 py-20 max-w-5xl mx-auto"
    >
      {/* Rounded Image */}
      <img
        src="/CEO.jpg"
        alt="KM Hair International CEO"
        className="w-[150px] h-[150px] md:w-[200px] md:h-[200px] object-cover rounded-full border-2 border-[#C5A14E] shadow-md"
      />

      {/* Text Section */}
      <div className="text-center md:text-left">
        <FaQuoteLeft className="text-3xl text-[#C5A14E] mb-4 mx-auto md:mx-0" />
        <p className="text-base md:text-xl text-gray-700 leading-relaxed mb-6 max-w-2xl">
          Our goal is to make the process as transparent and seamless as possible,
          so our clients enjoy peace of mind with every purchase, knowing they’re
          partnering with a team that values integrity as much as they do.
        </p>
        <h4 className="text-lg md:text-2xl font-semibold text-[#c2850a]">Eknathkannan Muthumohandoss</h4>
        <p className="text-gray-600">Sole Proprietor | KmhairInternational</p>
      </div>
    </section>
  );
};

export default CEOComponent;
