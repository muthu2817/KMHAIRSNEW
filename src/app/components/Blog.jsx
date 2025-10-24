"use client"; // Next.js App Router requirement

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { blogData } from "../Data/BlogData";
import Link from "next/link";
import Btn from "./Buttons/Button";

gsap.registerPlugin(ScrollTrigger);

const Blog = () => {
  const blogRef = useRef(null);

  useEffect(() => {
    if (!blogRef.current) return;

    // Animate entire blog section
    gsap.fromTo(
      blogRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: blogRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section ref={blogRef} className="py-16 opacity-0 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h3 className="bg-gradient-to-r from-[#c2850a] via-[#D2A637] to-[#c2850a] bg-clip-text text-transparent font-bold md:text-5xl text-3xl text-center">
          Read Our Latest Insights
        </h3>
        <p className="text-center text-stone-600 mt-4 max-w-2xl mx-auto">
          Stay updated with our research, industry trends, and innovative findings. 
          Explore our curated articles below.
        </p>

        {/* Blog cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-14 cursor-pointer">
          {blogData.map((blog, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl overflow-hidden shadow-lg bg-white/60 backdrop-blur-lg border border-stone-200 hover:shadow-2xl transition duration-500"
            >
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-60 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h6 className="text-[#c5a14e] uppercase tracking-wide font-semibold text-sm mb-2">
                  {blog.about}
                </h6>
                <p className="text-stone-900 text-lg font-semibold leading-snug group-hover:text-[#c5a14e] transition">
                  {blog.title}
                </p>
                <p className="text-stone-600 text-sm mt-3 line-clamp-3">
                  {blog.description}
                </p>
                <Link
                  href={`/blog/${blog.slug}`}
                  className="inline-block mt-4 text-sm text-[#c5a14e] font-medium hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View more button */}
        <div className="flex justify-center mt-16">
          <Link href="/blog">
            <Btn text="View All Blogs" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Blog;
