"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef, useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPageComponent() {
    const containerRef = useRef(null);

    useGSAP(() => {
        const sections = gsap.utils.toArray('[data-section]');
        
        sections.forEach((section, index) => {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: "power3.out",
                delay: index * 0.1,
            });
        });
        

        // Hero animation
        const hero = document.querySelector('[data-hero]');
        gsap.from(hero, {
            opacity: 0,
            y: -50,
            duration: 1.2,
            ease: "power4.out",
        });

    }, []);

    return (
        <div ref={containerRef} className="text-stone-700 bg-white">
            {/* Hero Section */}
            <section
                data-hero
                className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-20"
            >
                <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-500 via-purple-900 to-purple-700 sbg-clip-text text-transparent">
                    About Our Company
                </h1>
                <p className="text-lg md:text-xl max-w-2xl mt-4">
                    We are committed to delivering the best quality and service, making a difference in the industry.
                </p>
            </section>

            {/* Intro Section */}
            <section
                data-section
                className="px-4 py-16 flex flex-col lg:flex-row items-center justify-center gap-10"
            >
                <div className="max-w-2xl">
                    <h2 className="bg-gradient-to-r from-purple-500 via-purple-900 to-purple-700 bg-clip-text text-transparent font-semibold text-3xl md:text-4xl mb-4">
                        KM Hair International
                    </h2>
                    <p className="text-[18px] leading-relaxed">
                        KM Hair Extensions is an acknowledged organization from Sivaganga (Tamil Nadu) engaged in the production & trade of premium quality hair extensions.
                        <br /><br />
                        We are proud manufacturers and exporters of Indian Remy Curly, Straight, and Wavy Bulk Hair, as well as Weft Hair in various textures.
                        <br /><br />
                        All hair is ethically sourced from Indian Hindu temples through voluntary donation practices.
                    </p>
                </div>
                <img
                    src="/hairsegregation.webp"
                    alt="KM Hairs Factory"
                    className="w-full max-w-md rounded-2xl shadow-lg"
                />
            </section>

            {/* Experience Section */}
            <section data-section className="px-4 py-16 text-center" id='Philoshopy'>
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">Hands-On Industry Practice</h2>
                <p className="text-[18px] leading-relaxed max-w-4xl mx-auto">
                    Established in 2007, KM Hair Extensions was founded with a vision to provide top-tier hair extensions globally.
                    <br /><br />
                    Led by Mr. Eknath Kannan M, our journey has been defined by expertise, authenticity, and uncompromising quality.
                    <br /><br />
                    Discover our premium Indian virgin hair products in Straight, Wavy & Curly textures—carefully crafted and quality-checked for a global clientele.
                </p>
            </section>

            {/* Meet our CEO */}
            <section
                data-section
                className="px-4 py-16 flex flex-col lg:flex-row items-center justify-center gap-10"
            >
                <div className="max-w-2xl">
                    <h2 className="bg-gradient-to-r from-purple-500 via-purple-900 to-purple-700 bg-clip-text text-transparent font-semibold text-3xl md:text-4xl mb-4">
                        Meet our CEO
                    </h2>
                    <p className="text-[18px] leading-relaxed">
                        Mr. Eknath Kannan M, the visionary Founder and CEO of KM Hair Extensions, brings a passion for quality and excellence. 
                        <br /><br />
                        Under his leadership, the company has grown into a globally trusted brand in the human hair industry. With a focus on ethical sourcing, customer satisfaction, and uncompromised standards, Mr. Kannan continues to lead the charge in innovation and integrity.
                    </p>
                </div>
                <img
                    src="/CEO.jpg"
                    alt="CEO KM Hair"
                    className="w-full max-w-md rounded-2xl shadow-lg"
                />
            </section>

            {/* Process Flow */}
            <section data-section className="px-4 py-16 text-center">
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">Process Flow</h2>
                <p className="text-[18px] leading-relaxed max-w-4xl mx-auto">
                    Headquartered in Karaikudi, we source ethically donated virgin Indian hair from temples. Our expert artisans sort and grade the hair by length, texture, and tone.
                    <br /><br />
                    Hair is then gently cleansed using specialized shampoo and conditioner by our in-house R&D team, followed by transformation into premium products through specialized departments.
                    <br /><br />
                    Every stage is supervised by our Quality Control team to ensure only the best reaches our international partners.
                </p>
            </section>

            {/* Quality */}
            <section data-section className="px-4 py-16 text-center" id='Qualitysection'>
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">Quality</h2>
                <p className="text-[18px] leading-relaxed max-w-4xl mx-auto">
                    Recognized as one of the top unprocessed hair suppliers in Karaikudi, we are committed to delivering luxurious, durable, and affordable hair products tailored for excellence.
                </p>
            </section>

            {/* Warehousing */}
            <section data-section className="px-4 py-16 text-center">
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">Warehousing</h2>
                <p className="text-[18px] leading-relaxed max-w-4xl mx-auto">
                    Our spacious and hygienic warehousing facility ensures organized storage of high-volume orders. Every batch is categorized and managed by trained personnel for efficiency and hygiene.
                </p>
            </section>
        </div>
    );
}
