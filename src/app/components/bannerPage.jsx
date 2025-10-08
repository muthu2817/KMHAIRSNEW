'use client'
import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import Btn from "./Buttons/Button";
import { ProductSlider } from "./ImageSlider";
import { Award } from 'lucide-react';
import { Globe } from 'lucide-react';


const products = [
  { id: 1, name: "Virgin Hair", img: "./weftedBlack1.jpg" },
  { id: 2, name: "Remy Hair", img: "./weftedBlack1.jpg" },
  { id: 3, name: "Curly Hair", img: "./weftedBlack1.jpg" },
  { id: 4, name: "Straight Hair", img: "./weftedBlack1.jpg" },
];

function App() {
  const [current, setCurrent] = useState(0);
  const imageRef = useRef(null);
  const nameRef = useRef(null);

  // Animate both image and name together (slide in)
  const animateSlide = () => {
    const img = imageRef.current;
    const name = nameRef.current;
    if (!img || !name) return;
    // Animate both image and name as a group
    gsap.fromTo(
      [img, name],
      { scale: 0.92, opacity: 0, x: 80, filter: "blur(8px)" },
      { scale: 1, opacity: 1, x: 0, filter: "blur(0px)", duration: 0.9, ease: "power3.out", stagger: 0 }
    );
  };

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Animate on slide change
  useEffect(() => {
    animateSlide();
  }, [current]);

  // Initial animation
  useEffect(() => {
    animateSlide();
    // eslint-disable-next-line
  }, []);

  // Manual navigation (optional, for improved UX)
  const prevSlide = () => setCurrent((prev) => (prev - 1 + products.length) % products.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % products.length);

  return (
    <div className="max-h-screen flex items-center justify-center p-4 md:p-8 pt-20 md:pt-8 relative z-10 bg-[#f5f5f5]">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto gap-8 md:gap-24 py-6 md:py-10 px-4 md:px-12">
        {/* Text & Buttons */}
        <div className="flex flex-col justify-center space-y-4 md:space-y-7 text-center md:text-left max-w-xl">
          <p className="text-white md:text-lg ip:text-sm  bg-gradient-to-r from-[#C5A14E] via-[#D2A637] to-[#C5A14E] rounded-full md:px-6 md:py-3 ip:px-3 ip:py-2 ip:font-[500] w-fit mb-2 mx-auto md:mx-0">
            Licensed Temple Hair Collector
          </p>
          <h1 className="text-2xl md:text-5xl font-[500] text-gray-900 leading-tight">
            Global Human Hair Supplier
          </h1>
          <p className="text-gray-700 text-sm md:text-lg max-w-xl mx-auto md:mx-0">
            Premium, ethically sourced hair for brands, salons and B2B. Bulk or small orders, consistent quality, and reliable worldwide delivery.
          </p>
          <div className="flex flex-row gap-4">
            <div className="text-stone-800 inline-flex gap-1  ">
              <Award className="w-5 h-5" />
              <span>premium quality</span>
            </div>
            <div className="text-stone-800 inline-flex items-center justify-center gap-1 text-center">
              <Globe className="w-5 h-5" />
              <span>global shipping</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-2 justify-center md:justify-start">
            <Link href="/products" className="w-full sm:w-auto">
              <Btn text="Explore products" />
            </Link>
          </div>
        </div>

        {/* Image & Product Name */}
        <div className="flex items-center justify-center mt-8 w-full md:w-[480px] lg:w-[560px] shrink-0">
          <ProductSlider />
        </div>

      </div>
    </div>
  );
}

export default App;
