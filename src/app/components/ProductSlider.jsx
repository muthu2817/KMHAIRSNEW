'use client';
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { MoveRight } from 'lucide-react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Product = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (card) {
        gsap.fromTo(
          card,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%", // animate when card enters 80% of viewport
              toggleActions: "play none none reverse",
            },
            delay: i * 0.2, // slight stagger effect
          }
        );
      }
    });
  }, []);

  return (
    <div className="w-full text-stone-900 flex flex-col justify-center items-center gap-y-10 p-10">
      <div className="flex flex-col justify-center items-center">
        <span className="text-white bg-gradient-to-r from-[#c2850a] via-[#D2A637] to-[#c2850a]
            p-2 px-6 text-lg rounded-full mx-auto">
          Premium collection
        </span>
        <h3 className="text-4xl font-[600] py-6">Our Premium Hair Products & Collections</h3>
      </div>

      <div className="flex flex-col gap-8 w-full pt-10">

        {/* Product Card - Left */}
        <Link href='/products/SingleDonorBulkHair'>
          <div
            ref={(el) => (cardsRef.current[0] = el)}
            className=" cursor-pointer relative w-full md:w-[75%] h-[350px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg group self-start"
          >
            <Image
              src="/Img1.jpg"
              alt="Virgin Hair Extensions"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 text-white">
              <h4 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wide text-[#c2850a]">
                Single donor Bulk hair Extensions
              </h4>
              <p className="text-xs sm:text-sm md:text-base text-gray-200 mt-1 sm:mt-2 max-w-[90%] sm:max-w-xs">
                Premium extensions ethically sourced, available in multiple textures.
              </p>
            </div>
            <button className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-[#c2850a] flex items-center justify-center text-black hover:bg-[#a68534] transition">
              <MoveRight size={18} className="sm:size-5 md:size-6" />
            </button>
          </div>
        </Link>

        {/* Product Card - Right */}
        <div
          ref={(el) => (cardsRef.current[1] = el)}
          className="cursor-pointer relative w-full md:w-[75%] h-[350px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg group self-end"
        >
          <Link href='/products/WeftedBundles'>
            <Image
              src="/Img2.jpg"
              alt="Virgin Hair Extensions"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 text-white">
              <h4 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wide text-[#c2850a]">
                Wefted Bundles
              </h4>
              <p className="text-xs sm:text-sm md:text-base text-gray-200 mt-1 sm:mt-2 max-w-[90%] sm:max-w-xs">
                Soft, durable, and natural shine for a flawless look.
              </p>
            </div>

            <button className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-[#c2850a] flex items-center justify-center text-black hover:bg-[#a68534] transition">
              <MoveRight size={18} className="sm:size-5 md:size-6" />
            </button>
          </Link>
        </div>

        {/* Product Card - Left */}
        <div
          ref={(el) => (cardsRef.current[2] = el)}
          className="relative w-full md:w-[75%] h-[350px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg group self-start"
        >

          <Link href='/products/LaceClosures'>
          <Image
            src="/laceClosures.webp"
            alt="Virgin Hair Extensions"
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 text-white">
            <h4 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wide text-[#c2850a]">
              Lace Closures
            </h4>
            <p className="text-xs sm:text-sm md:text-base text-gray-200 mt-1 sm:mt-2 max-w-[90%] sm:max-w-xs">
              Choose from straight, wavy, or curly textures, 12" to 30".
            </p>
          </div>
            <button className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-[#c2850a] flex items-center justify-center text-black hover:bg-[#a68534] transition">
              <MoveRight size={18} className="sm:size-5 md:size-6" />
            </button>
          </Link>
        </div>

        {/* Product Card - Full Width */}
          <div
            ref={(el) => (cardsRef.current[3] = el)}
            className="cursor-pointer relative w-full h-[350px] sm:h-[400px] md:h-[700px] rounded-2xl overflow-hidden shadow-lg group"
          >
        <Link href='/products/LaceFrontals'>
            <Image
              src="/Img3.jpg"
              alt="Virgin Hair Extensions"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 text-white">
              <h4 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wide text-[#c2850a]">
                Lace Frontals
              </h4>
              <p className="text-xs sm:text-sm md:text-base text-gray-200 mt-1 sm:mt-2 max-w-[90%] sm:max-w-md">
                Long-lasting shine and strength for a premium experience.
              </p>
            </div>
            <button className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-[#c2850a] flex items-center justify-center text-black hover:bg-[#a68534] transition">
              <MoveRight size={18} className="sm:size-5 md:size-6" />
            </button>
        </Link>
          </div>
      </div>
    </div>
  );
};

export default Product;
