"use client";

import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import { motion } from "framer-motion";

export default function AboutBanner() {
  return (
    <div className="relative w-screen h-[70vh]">
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Animated content */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-center items-center text-center text-white gap-4 px-5"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold">Accomodation</h1>
        <p className="max-w-lg text-sm md:text-base">
          Experience comfort redefined. Choose from our thoughtfully designed rooms and suites crafted for relaxation and luxury
        </p>
      </motion.div>

      {/* Breadcrumb */}
      <div className="absolute bg-black/50 w-full p-2 bottom-0 pl-28 flex items-center gap-2 text-white text-sm md:text-md">
        <FaArrowLeft />
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <span className="underline underline-offset-2">Accomodation</span>
      </div>
    </div>
  );
}
