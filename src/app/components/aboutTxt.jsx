'use client';
import Link from "next/link";
import { images } from '../Data/Images';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Btn from "./Buttons/Button";
import { icons } from "lucide-react";
import { Award } from 'lucide-react';
import { Shield } from 'lucide-react';
import { TruckElectric } from 'lucide-react';
import { LeafyGreen } from 'lucide-react';



gsap.registerPlugin(ScrollTrigger);


const AboutComponent = () => {
    const aboutDivRef = useRef();
    const parentRef = useRef();
    const processFlowRef = useRef();

    useGSAP(() => {
        gsap.fromTo(parentRef.current, { y: 100, position: 'relative', opacity: 0 },
            {
                opacity: 1, y: 0, duration: 1, scrollTrigger: {
                    trigger: aboutDivRef.current,
                    start: 'top 80%',
                }
            })
    }, { scope: aboutDivRef }
    )


    const data = [
        { id: 1, title: "Government Licensed", icon: Award },
        { id: 2, title: "Premium Quality",icon: Shield },
        { id: 3, title: "Timely Delivery",icon: TruckElectric },
        { id: 4, title: "Authentic",icon: LeafyGreen },
    ];

    return (
        <>
            {/* about text */}
            <div
                ref={parentRef}
                className="flex flex-col md:flex-row justify-around items-center p-4 w-full py-20"
            >
                {/* About Section */}
                <div
                    ref={aboutDivRef}
                    className="md:py-6 rounded-lg px-2 capitalize"
                >
                    <div className="flex flex-col justify-center gap-y-4 text-center ip:text-left md:w-[700px]">
                        <h1 className=" bg-gradient-to-r from-[#C5A14E] via-red-500 to-[#C5A14E]
           bg-clip-text text-transparent md:text-xl font-[500]">
                            About Km Hair International
                        </h1>
                        <p className="text-stone-700 md:text-2xl ip:text-xl font-semibold capitalize text-justify tracking-tight">
                            KM Hair International is a leading human hair export company based in South India. 
                        </p>
                        <p className="text-stone-700 md:text-lg  capitalize text-justify tracking-tight">
                          We specialize in sourcing high-quality temple hair through government-controlled tenders and auctions, ensuring authenticity and ethical collection.
                        </p>

                            <Link href="/about">
                                <Btn text="Learn More" />
                            </Link>
                        
                      </div>
                   
                  
                </div>

                {/* Grid Section */}
                <div className="grid grid-cols-1 ip:grid-cols-2 gap-6 p-4 md:max-w-lg">
                    {data.map((item) => (
                        <div
                            key={item.id}
                            className="bg-purple-100 md:h-[150px] ip:h-[130px] shadow-md rounded-xl p-6 hover:shadow-lg transition text-center"
                        >
                            <item.icon className="w-8 h-8 text-black mx-auto mb-3" />
                            <h3 className="md:text-xl ip:text-sm font-semibold pb-2 text-black">{item.title}</h3>
                            <p className="text-gray-600">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>


        </>
    );
};

export default AboutComponent;
