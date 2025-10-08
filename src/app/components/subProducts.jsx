'use client';
import { DetailDescription } from "../Data/CategoryData";
import { useState } from "react";
import { HiBadgeCheck } from "react-icons/hi";

const Productsub = ({ props }) => {
  // Find product by ProductName instead of id
  const product = DetailDescription.find(sub => sub.ProductName === props);

  // Handle missing product gracefully
  if (!product) {
    return (
      <div className="mt-20 text-center text-red-500 text-xl font-semibold">
        Product not found
      </div>
    );
  }

  const [Img, setImg] = useState(product.images[0]);

  return (
    <div className="mt-20 bg-[#f5f5f5] text-black px-4 sm:px-8 md:px-16 lg:px-24 py-20">
      {/* Heading */}
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-12 capitalize tracking-wide text-center lg:text-left">
        {product.parent}
      </h1>

      <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 items-start">
        {/* Left - Main Image */}
        <div className="flex-1 flex flex-col items-center">
          <div className="relative">
            <img
              src={Img}
              alt={product.ProductName}
              className="w-full max-w-[550px] h-[370px] rounded-2xl shadow-2xl object-cover border border-[#C5A14E]"
            />
            <span className="absolute -top-4 -left-4 bg-gradient-to-r from-yellow-400 to-red-500 text-xs font-bold uppercase px-3 py-1 rounded-full shadow-md">
              Featured
            </span>
          </div>

          {/* Thumbnails */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {product.images.map((image, idx) => (
              <img
                key={idx}
                src={image}
                alt={`Thumbnail ${idx}`}
                onClick={() => setImg(image)}
                className={`w-24 h-24 rounded-xl object-cover cursor-pointer border-2 duration-300 shadow-md hover:scale-105 ${
                  Img === image
                    ? "border-yellow-400 ring-2 ring-yellow-400"
                    : "border-transparent hover:border-gray-500"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right - Content */}
        <div className="flex-1 space-y-10">
          {/* Title & Description */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-black capitalize mb-4">
              
            </h2>
            <p className="text-lg leading-relaxed max-w-xl">
              {product.subText}
            </p>
          </div>

          {/* Bullet Points */}
          <div>
            <h3 className="text-2xl font-semibold  mb-4">
              Why Choose This?
            </h3>
            <ul className="space-y-4 text-lg ">
              {product.description.map((desc, i) => (
                <li key={i} className="flex items-start gap-3">
                  <HiBadgeCheck className="text-green-400 text-2xl mt-1" />
                  <span>{desc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sizes */}
          <div>
            <h3 className="text-2xl font-semibold  mb-4 capitalize">
              Available Sizes
            </h3>
            <div className="flex gap-4 flex-wrap">
              {['10"-18"', '19"-26"', '27"-above'].map((size, idx) => (
                <span
                  key={idx}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 px-5 rounded-lg text-sm font-semibold shadow-md hover:scale-105 transition-transform duration-300"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          {/* Textures */}
          <div>
            <h3 className="text-2xl font-semibold text-black mb-4 capitalize">
              Available Textures
            </h3>
            <div className="flex gap-8 flex-wrap text-center">
              {["natural wavy", "natural curly", "natural straight"].map(
                (label, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center cursor-pointer group"
                  >
                    <div className="relative">
                      <img
                        src="/weftedBlack1.jpg"
                        alt={label}
                        className="w-28 h-28 rounded-full object-cover shadow-md group-hover:scale-110 transition-transform duration-300 border border-gray-600"
                      />
                      <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-xs font-bold uppercase tracking-wide text-white">
                        View
                      </div>
                    </div>
                    <p className="mt-3 capitalize text-sm font-medium text-black group-hover:text-yellow-400">
                      {label}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Productsub;
