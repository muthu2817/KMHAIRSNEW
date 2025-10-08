"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const images = [
   "/hair cleaning.jpg",
  "/haircollection.jpg",
  "/hairsegregation.webp",
  "/hairShowcase.jpg",
  "/qualitycheck.webp"
];

export default function ImageSlider() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    const sliderWidth = slider.scrollWidth / 2; // Half the width since we duplicate images

    gsap.to(slider, {
      x: `-${sliderWidth}px`,
      duration: 15,
      ease: "linear",
      repeat: -1, // Infinite loop
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % sliderWidth), // Resets at halfway
      },
    });
  }, []);

  return (
    <div className="slider-container">
      <div className="slider-track" ref={sliderRef}>
        {[...images, ...images].map((src, index) => (
          <div key={index} className="slide">
            <img src={src} alt={`Slide ${index + 1}`} />
          </div>
        ))}
      </div>
      <style jsx>{`
        .slider-container {
          width: 100%;
          overflow: hidden;
          padding: 20px 0;
          white-space: nowrap;
          position: relative;
        }
        .slider-track {
          display: flex;
          width: fit-content;
        }
        .slide {
          flex-shrink: 0;
          width: 350px;
          margin-right: 20px;
          height:350px;
        }
        .slide img {
          width: 100%;
          height:100%;
          border-radius: 10px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          object-fit:cover;
        }

        @media screen and (max-width: 700px) and (min-width: 375px){
        .slide {
          width:250px;
          height:250px;
        }
      }
      `}</style>
    </div>
  );
}
