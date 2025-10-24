import { FaFacebookSquare, FaInstagram, FaYoutube, FaRegCopyright } from "react-icons/fa";
import Image from 'next/image';
import logo from '../../../public/logo.png';
import Link from "next/link";

const Footer = () => {
  return (
   <footer className="relative bg-gradient-to-t from-purple-200 via-white to-purple-100 pt-16 pb-8 shadow-lg overflow-hidden">

  <div className="max-w-7xl mx-auto px-6 md:px-12 z-20 relative">
    {/* Top Grid */}
    <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-10">
      {/* Logo & Tagline */}
      <div className="md:col-span-2 flex flex-col items-start md:items-start justify-between">
        <Image src={logo} alt="KM Hair Logo" width={170} height={60} className="rounded shadow-sm mb-4" />
        <p className="text-purple-950 font-medium text-base italic leading-relaxed bg-white/70 p-3 rounded shadow">
          Enhancing your hair journey <br /> with <span className="text-purple-700 font-semibold">quality & care</span>.
        </p>
      </div>

      {/* Company */}
      <div>
        <h2 className="text-md font-bold uppercase text-purple-800 tracking-widest mb-4">Company</h2>
        <ul className="space-y-2 text-gray-700 font-medium">
          <li><Link href="/about" className="hover:text-purple-600 transition-colors">About Us</Link></li>
          <li><Link href="/Gallery" className="hover:text-purple-600 transition-colors">Gallery</Link></li>
          <li><Link href="/about#Philoshopy" className="hover:text-purple-600 transition-colors">Our Philosophy</Link></li>
          <li><Link href="/about#Qualitysection" className="hover:text-purple-600 transition-colors">Quality Standards</Link></li>
          <li><Link href="#" className="hover:text-purple-600 transition-colors">Categories</Link></li>
        </ul>
      </div>

      {/* Products */}
      <div>
        <h2 className="text-md font-bold uppercase text-purple-800 tracking-widest mb-4">Products</h2>
        <ul className="space-y-2 text-gray-700 font-medium">
          <li><Link href="/" className="hover:text-purple-600 transition-colors">Categories</Link></li>
          <li><Link href="/" className="hover:text-purple-600 transition-colors">Raw Black Hair</Link></li>
          <li><Link href="/" className="hover:text-purple-600 transition-colors">Raw Natural Gray Hair</Link></li>
          <li><Link href="/" className="hover:text-purple-600 transition-colors">Raw Dyed Hair</Link></li>
          <li><Link href="/" className="hover:text-purple-600 transition-colors">Natural Straight</Link></li>
          <li><Link href="/" className="hover:text-purple-600 transition-colors">Natural Wavy</Link></li>
          <li><Link href="/" className="hover:text-purple-600 transition-colors">Natural Curly</Link></li>
        </ul>
      </div>

      {/* Support */}
      <div>
        <h2 className="text-md font-bold uppercase text-purple-800 tracking-widest mb-4">Support</h2>
        <ul className="space-y-2 text-gray-700 font-medium">
          <li><Link href="/faq" className="hover:text-purple-600 transition-colors">FAQ</Link></li>
          <li><Link href="/contactus" className="hover:text-purple-600 transition-colors">Contact Us</Link></li>
          <li><Link href="/contactus#ContactCard" className="hover:text-purple-600 transition-colors">Factory Location</Link></li>
        </ul>
      </div>
    </div>

    {/* Divider with subtle shadow */}
    <div className="relative my-8">
      <hr className="border-t-2 border-purple-300" />
      <div className="absolute left-1/2 transform -translate-x-1/2 -top-3 bg-purple-100 px-6 py-2 rounded-full shadow-md border border-purple-300">
        <span className="text-purple-900 font-semibold text-xs tracking-widest">Connect With Us</span>
      </div>
    </div>

    {/* Bottom Section */}
    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
      {/* Social Links */}
      <div className="flex gap-5 text-purple-800">
        <Link href="https://www.facebook.com/kmhairinternational" target="_blank" aria-label="Facebook" className="hover:text-pink-600 transition">
          <FaFacebookSquare size={28} />
        </Link>
        <Link href="https://www.instagram.com/kmhairinternational" target="_blank" aria-label="Instagram" className="hover:text-pink-600 transition">
          <FaInstagram size={28} />
        </Link>
        <Link href="https://www.youtube.com/@kmhairinternational" target="_blank" aria-label="YouTube" className="hover:text-pink-600 transition">
          <FaYoutube size={28} />
        </Link>
      </div>
      {/* Copyright */}
      <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
        <FaRegCopyright />
        <span className="tracking-wide">2025 KM Hair International</span>
      </div>
    </div>
  </div>

  {/* Decorative SVG Curve at Bottom */}
  <div aria-hidden="true" className="absolute bottom-0 left-0 w-full">
    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-10">
      <path d="M0 40 C 480 80, 960 0, 1440 40 L1440 60 L0 60 Z" fill="#a78bfa" fillOpacity="0.18"/>
    </svg>
  </div>
</footer>

  );
};

export default Footer;
