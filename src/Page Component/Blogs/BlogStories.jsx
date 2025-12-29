"use client";

import { MdOutlineMessage } from 'react-icons/md';
import { Great_Vibes } from "next/font/google";
import Link from 'next/link'; 
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
});

export default function BlogStories() {
    const images = [
        {
            image: '/marriage1.jpg',
            slug: "marriage-blog",
            date: 'Sept 6, 2019 Admin',
            Title: 'Discover the most beautiful resorts in Asia',
            Button: 'Read more',
        },
        {
            image: '/marriage2.jpg',
            slug: "birthday-blog",
            date: 'Sept 6, 2019 Admin',
            Title: 'Relax and unwind at top luxury resorts',
            Button: 'Read more',
        },
        {
            image: '/marriage3.jpg',
            slug: "meeting-blog",
            date: 'Sept 6, 2019 Admin',
            Title: 'Experience the charm of seaside resorts',
            Button: 'Read more',
        },
    ];

    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
    const controls = useAnimation();

    if(inView){
      controls.start("visible");
    }

    const containerVariants = {
      hidden: {},
      visible: { 
        transition: { staggerChildren: 0.2 } 
      }
    };

    const cardVariants = {
      hidden: { opacity: 0, y: 50, scale: 0.95 },
      visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <div className="flex flex-col bg-gray-100 items-center justify-center h-lvh py-20">
            <div className="w-full relative flex flex-col items-center justify-center">
                <h1
                    className={`${greatVibes.className} lg:text-7xl text-5xl absolute text-red-800 -top-6 lg:-top-10 italic`}
                >
                    Blogs
                </h1>
                <h2
                    className="text-4xl text-gray-600"
                    style={{ fontFamily: "Times New Roman, Times, serif" }}
                >
                    Recent Blogs
                </h2>
            </div>

            <motion.div 
                ref={ref}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-8 gap-8 w-11/12 md:w-3/4 mx-auto"
                variants={containerVariants}
                initial="hidden"
                animate={controls}
            >
                {images.map((val, i) => (
                    <motion.div 
                        key={i}
                        className="flex flex-col gap-4 hover:bg-white cursor-pointer group transition-all duration-700 delay-75 ease-in-out p-4 hover:shadow-lg hover:rounded-lg"
                        variants={cardVariants}
                    >
                        <div className='h-80 overflow-clip w-full rounded-lg'>
                            <img
                                src={val.image}
                                className="w-full h-full object-cover transition-all duration-700 group-hover:rotate-3 delay-75 group-hover:scale-110"
                                alt="Blog Thumbnail"
                            />
                        </div>
                        <div className="text-sm text-gray-400 group-hover:text-black">{val.date}</div>
                        <div className="text-2xl text-gray-400 font-bold group-hover:text-gray-700 sm:text-xl md:text-2xl">{val.Title}</div>
                    
                        <Link 
                            href={`/blogs/${val.slug}`} 
                            className="flex justify-between items-center group-hover:text-red-600 text-sm sm:text-base"
                        >
                            {val.Button}
                            <span className="text-gray-400 ml-2">
                                <MdOutlineMessage />
                            </span>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
