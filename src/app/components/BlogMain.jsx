'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const blogs = [
    {
        id: 1,
        title: 'The Rise of Drone Robotics',
        description: 'Explore how machine learning is powering the future of autonomous aerial systems.',
    },
    {
        id: 2,
        title: 'AI in Agriculture',
        description: 'How drones are transforming the way we monitor and improve crop yields.',
    },
    {
        id: 3,
        title: 'Urban Delivery by Drones',
        description: 'Can drones become the next major revolution in delivery logistics?',
    },
];

export default function BlogPage() {
    const titleRef = useRef(null);
    const BlogParentRef = useRef();

    useGSAP(() => {
        gsap.fromTo(BlogParentRef.current,
            {
                opacity: 0,
                y: -100
            },
            {
                opacity: 1,
                y: 0,
                duration: 3
            })

    }, { scope: BlogParentRef })

    return (
        <div className="min-h-screen bg-white px-4 py-12 md:px-12" ref={BlogParentRef}>
            <img src="/BlogLanding.png" alt="blog landing page" className="md:w-[500px] md:h-[500px] ip:w-[380px] ip:h-[400px] mx-auto mt-10" />

            <h1 ref={titleRef} className="text-4xl md:text-6xl font-bold text-center text-gray-800 mb-12">
                Blog & Insights
            </h1>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {blogs.map((blog, i) => (
                    <div
                        key={blog.id}
                       
                        className="bg-gray-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300"
                    >
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">{blog.title}</h2>
                        <p className="text-gray-600">{blog.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
