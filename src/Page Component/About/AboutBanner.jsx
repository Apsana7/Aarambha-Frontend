"use client";

import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import { motion } from "framer-motion";

export default function AboutBanner() {
  return (
    <div className="relative w-screen h-[70vh]">

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Heading & Description */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-center items-center text-center text-white gap-4 px-5"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          className="text-5xl md:text-6xl font-bold"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          About Us
        </motion.h1>
        <motion.p
          className="max-w-lg text-sm md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Discover our story — where comfort, elegance, and warm hospitality come together to create unforgettable moments for every guest.
        </motion.p>
      </motion.div>

      {/* Breadcrumb */}
      <motion.div
        className="absolute bg-black/50 w-full p-2 bottom-0 pl-28 flex items-center gap-2 text-white text-sm md:text-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        <FaArrowLeft />
        <motion.div whileHover={{ scale: 1.1, x: -2 }} transition={{ type: "spring", stiffness: 120 }}>
          <Link href="/" className="hover:underline">Home</Link>
        </motion.div>
        <span>/</span>
        <motion.span whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 120 }}>
          <span className="underline underline-offset-2">About Us</span>
        </motion.span>
      </motion.div>

    </div>
  );
}
