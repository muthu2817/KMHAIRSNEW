import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

// Import product images


const products = [
  {
    id: 1,
    name: "Single donor Bulk hair Extensions",
    image: '/Img1.jpg',
    description: "Premium natural black straight hair",
  },
  {
    id: 2,
    name: "Wefted Bundles",
    image: '/Img2.jpg',
    description: "Rich brown curly texture",
  },
  {
    id: 3,
    name: "Lace Closures",
    image: '/laceClosures.webp',
    description: "Luxury honey blonde waves",
  },
  {
    id: 4,
    name: "Lace Frontals",
    image: '/Img4.jpg',
    description: "Dark chocolate deep wave",
  },
];

export const ProductSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
    setIsAutoPlaying(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <div className="ip:mt-[5px] md:mt-[100px] relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xl xl:max-w-2xl mx-auto">
      {/* 3D Card Stack Container */}
      <div
        className="
          relative 
          h-[260px] 
          sm:h-[320px] 
          md:h-[400px] 
          lg:h-[480px] 
          xl:h-[540px] 
          perspective-1000"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {products.map((product, index) => {
          const isActive = index === currentIndex;
          const offset = index - currentIndex;

          // Calculate transforms for 3D stack effect
          const getTransform = () => {
            if (offset === 0) {
              return `translateZ(0px) translateY(0px) rotateY(0deg) scale(1)`;
            } else if (
              offset === 1 ||
              (currentIndex === products.length - 1 && index === 0)
            ) {
              return `translateZ(-40px) translateY(10px) translateX(20px) rotateY(-15deg) scale(0.95)`;
            } else if (
              offset === -1 ||
              (currentIndex === 0 && index === products.length - 1)
            ) {
              return `translateZ(-50px) translateY(15px) translateX(-15px) rotateY(10deg) scale(0.9)`;
            } else {
              return `translateZ(-60px) translateY(20px) scale(0.8) opacity(0)`;
            }
          };

          const getZIndex = () => {
            if (offset === 0) return 30;
            if (Math.abs(offset) === 1) return 20;
            return 10;
          };

          return (
            <div
              key={product.id}
              className="absolute inset-0 transition-all duration-700 ease-out cursor-pointer transform-gpu will-change-transform"
              style={{
                transform: getTransform(),
                zIndex: getZIndex(),
                opacity: Math.abs(offset) > 1 ? 0 : 1,
              }}
              onClick={() => goToSlide(index)}
            >
              <div
                className={`
                  relative w-full rounded-2xl overflow-hidden 
                  bg-gradient-to-br from-white to-gray-50 shadow-2xl 
                  hover:shadow-3xl transition-all duration-300 
                `}
              >
                <div className="
                  relative w-full 
                  h-[240px] 
                  md:h-[360px] 
                  overflow-hidden rounded-t-2xl
                  
                ">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 1024px) 320px"
                    className={`object-cover transition-all duration-500
                      ${isActive ? "scale-100" : "scale-105"} 
                      ${isHovered && isActive ? "scale-110" : ""}`}
                    style={{ objectFit: "cover" }}
                    priority={isActive}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  {/* Floating product info */}
                  <div className="absolute bottom-0 p-3 md:p-5 lg:p-8">
                    <div className="backdrop-blur-sm bg-white/10 rounded-full p-3 md:p-2 md:px-8 border border-white/10">
                      <h3 className="text-base md:text-xl lg:text-2xl font-semibold mb-1 text-white">
                        {product.name}
                      </h3>
                      {/* Premium badge */}
                      {/* <div className="mt-2 inline-flex items-center space-x-1 bg-accent/20 text-accent-foreground px-2 py-0.5 rounded-full text-[10px] font-medium">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <span>Premium Quality</span>
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
