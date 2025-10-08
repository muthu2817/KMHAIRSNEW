'use client'
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { MdOutlineArrowOutward } from "react-icons/md";
import { RiMenu3Fill } from "react-icons/ri";
import { FaFacebookSquare, FaInstagram, FaYoutube } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";

// Import assets directly from public folder
const logo = '/logo.png';
const close_icon = '/close.png';

const Routes = [
    { id: 1, path: "/", option: "Home" },
    { id: 2, path: "/about", option: "About Us" },
    { id: 3, path: "/blog", option: "blog" },
    { id: 4, path: "/faq", option: "FAQs" },
    { id: 5, path: "/products", option: "Products" },
];

const NavMain = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navRef = useRef(null);

    // Prevent body scroll when mobile nav is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Mobile nav open/close logic (no GSAP, just CSS transform)
    const openNav = () => setIsOpen(true);
    const closeNav = () => setIsOpen(false);

    return (
        <>
            <div
                className={`flex items-center justify-between w-full fixed top-0 left-0 z-[1000] p-2 px-4 md:px-8 transition-all duration-300
                ${scrolled ? "bg-[#f5f5f5] shadow-md" : "bg-[#f5f5f5]"}`}
                style={{ minHeight: "64px" }}
            >
                <Link href="/">
                    <img src={logo} alt="company logo" className="w-30 h-20 cursor-pointer" />
                </Link>

                {/* Desktop Navbar */}
                <div className="hidden md:flex items-center justify-between w-full max-w-5xl">
                    <ul className="flex gap-12 list-none items-center">
                        {Routes.map((route) => (
                            <li key={route.id}>
                                <Link href={route.path} className="text-[18px] font-Medium text-stone-700 font-[500] uppercase hover:text-red-600 transition">
                                    {route.option}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <Link href="/contactus" className="flex justify-center items-center border-2 border-stone-900 text-black px-4 py-2 rounded-lg hover:text-stone-700 transition">
                        <span>Get in touch</span>
                        <MdOutlineArrowOutward className="inline ml-1" />
                    </Link>
                </div>

                {/* Mobile Navbar */}
                <div className="flex justify-center items-center md:hidden">
                    {/* Hamburger Button */}
                    <button
                        className="text-3xl cursor-pointer z-20 relative focus:outline-none"
                        aria-label="Open navigation menu"
                        onClick={openNav}
                    >
                        <RiMenu3Fill className="text-[#252525]" />
                    </button>
                </div>
            </div>

            {/* Overlay for fade effect */}
            <div
                className={`fixed inset-0 bg-black/60 transition-opacity duration-300 z-[999] ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
                onClick={closeNav}
                aria-hidden="true"
            />

            {/* Animated Mobile Nav Drawer */}
            <nav
                ref={navRef}
                className={`fixed top-0 right-0 h-full w-[85vw] max-w-xs bg-white shadow-2xl z-[1001]
                    transition-transform duration-400 ease-[cubic-bezier(0.77,0,0.175,1)] flex flex-col
                    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
                style={{ boxShadow: "0 0 40px 0 rgba(0,0,0,0.18)" }}
                aria-label="Mobile navigation"
            >
                {/* Header with logo and close */}
                <div className="flex justify-between items-center p-5 border-b border-gray-200">
                    <img src={logo} alt="company logo" className="w-20 h-12" />
                    <button
                        className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
                        aria-label="Close navigation menu"
                        onClick={closeNav}
                    >
                        <img src={close_icon} alt="close" className="w-7 h-7" />
                    </button>
                </div>

                {/* Nav Links */}
                <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col">
                    <ul className="flex flex-col gap-5 mb-8">
                        {Routes.map((route, idx) => (
                            <li key={idx}>
                                <Link
                                    href={route.path}
                                    className="text-stone-800 text-lg font-semibold uppercase tracking-wide hover:text-[#00C900] transition"
                                    onClick={closeNav}
                                >
                                    {route.option}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Contact & Social */}
                    <div className="mt-auto border-t border-gray-200 pt-6">
                        <div className="space-y-3 mb-5">
                            <div className="flex items-center text-sm text-stone-700">
                                <IoLocationSharp className="mr-2 text-[#00C900]" />
                                Chennai, Tamilnadu, India.
                            </div>
                            <div className="flex items-center text-sm text-stone-700">
                                <IoLocationSharp className="mr-2 text-[#00C900]" />
                                Karaikkudi, Tamilnadu, India.
                            </div>
                        </div>
                        <div className="flex gap-5 text-2xl text-[#252525] mb-5">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                <FaFacebookSquare className="hover:text-[#00C900] transition cursor-pointer" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                <FaInstagram className="hover:text-[#00C900] transition cursor-pointer" />
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                                <FaYoutube className="hover:text-[#00C900] transition cursor-pointer" />
                            </a>
                        </div>
                        <div className="space-y-2">
                            <div>
                                <p className="text-gray-500 text-xs mb-1">Email:</p>
                                <a href="mailto:sales@kmhairinternational.com" className="text-stone-800 text-sm hover:text-[#00C900] transition">
                                    sales@kmhairinternational.com
                                </a>
                            </div>
                            <div>
                                <p className="text-gray-500 text-xs mb-1">Phone:</p>
                                <div className="space-y-1">
                                    <a href="tel:+917200996170" className="text-stone-800 text-sm block hover:text-[#00C900] transition">91-72009 96170</a>
                                    <a href="tel:+917904431199" className="text-stone-800 text-sm block hover:text-[#00C900] transition">91-79044 31199</a>
                                    <a href="tel:+919360812093" className="text-stone-800 text-sm block hover:text-[#00C900] transition">91-93608 12093</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default NavMain;
