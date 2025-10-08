"use client";

import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
import Link from "next/link";
import Products from "./Productpage";
import Footer from "./Footer";

gsap.registerPlugin(ScrollTrigger);

const products = [
    { id: 1, name: "Temple Raw Hair", price: "$199", img: "/cover_1.png" },
    { id: 2, name: "Premium Curly Hair", price: "$249", img: "/cover_2.png" },
    { id: 3, name: "Luxury Straight Hair", price: "$299", img: "/cover_4.jpg" },
];

const ProductPage = () => {
    const gridRef = useRef(null);

    useGSAP(() => {
        gsap.from(gridRef.current, {
            scrollTrigger: { trigger: gridRef.current, start: "top 80%" },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power3.out",
        });
    }, []);

    return (
        <div className="bg-transparent text-white min-h-screen">
            {/* Hero Section */}
            <div className="relative w-full h-[80vh] md:h-[70vh] ip:h-[50vh] overflow-hidden">
                {/* Background Image */}
                <Image
                    src="/bannerimage.png"
                    alt="Banner"
                    fill
                    className="object-fill"
                />

                {/* Black Overlay */}
                <div className="absolute inset-0 bg-black/30 z-10" />

                {/* Hero Text */}
                <div className="absolute inset-0 flex items-center justify-center px-4 z-20">
                    <div className="text-center max-w-3xl">
                        <h1 className="text-3xl md:text-6xl font-bold text-gray-100 drop-shadow-lg">
                            Explore Premium Hair Collection
                        </h1>
                        <p className="mt-4 text-lg md:text-2xl text-gray-200">
                            Ethically sourced temple hair — choose from a range of luxurious textures.
                        </p>
                    </div>
                </div>
            </div>

            <Products />
            <Footer/>
        </div>
    );
};

export default ProductPage;
