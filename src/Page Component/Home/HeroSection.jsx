"use client";

import Link from "next/link";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { motion } from "framer-motion";

export default function Banner() {
  const images = [
    { image: "bg-2.webp" },
    { image: "pool.jpg" },
    { image: "hotelview2.jpg" },
    { image: "bg-2.webp" },
  ];

  return (
    <section className="relative w-full min-h-screen overflow-hidden">

      {/* Gradient Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-black/70 z-10"
      />

      {/* Carousel */}
      <Carousel
        autoPlay
        interval={7000}
        infiniteLoop
        showStatus={false}
        showThumbs={false}
        showIndicators={false}
        showArrows={false}
        animationHandler="fade"
      >
        {images.map((val, index) => (
          <motion.div
            key={index}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 3,
              ease: [0.25, 0.46, 0.45, 0.94], // smooth spring-like easing
            }}
          >
            <img
              src={val.image}
              className="w-full h-screen object-cover"
              alt="banner"
            />
          </motion.div>
        ))}
      </Carousel>

      {/* Center Text */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white px-4">
        <motion.h1
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 0.8,
            duration: 1.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="text-6xl md:text-8xl font-bold mb-4"
          style={{ fontFamily: "Times New Roman, Times, serif" }}
        >
          Aarambha
        </motion.h1>

        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 1.3,
            duration: 1.5,
            ease: "easeInOut",
          }}
          className="text-sm md:text-xl tracking-wider font-semibold"
        >
          Welcome to a World of <span className="text-red-500">Comfort</span>.
        </motion.h2>
      </div>

      {/* Booking Card */}
      <motion.div
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          delay: 1.7,
          duration: 1.5,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        className="lg:absolute bottom-22 left-0 w-full px-4 md:px-12 z-30"
      >
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 90, damping: 14 }}
          className="max-w-6xl mx-auto bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 p-6"
        >
          {/* Check-in */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-800">
              Check-in
            </label>
            <input
              type="date"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-800 outline-none transition"
            />
          </div>

          {/* Check-out */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-800">
              Check-out
            </label>
            <input
              type="date"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-800 outline-none transition"
            />
          </div>

          {/* Room Type */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-800">
              Room Type
            </label>
            <select className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-800 outline-none transition">
              <option>Suite</option>
              <option>Deluxe</option>
              <option>Standard</option>
            </select>
          </div>

          {/* Guests */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-800">
              Guests
            </label>
            <select className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-800 outline-none transition">
              <option>1 Adult</option>
              <option>2 Adults</option>
              <option>Family</option>
            </select>
          </div>

          {/* Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="flex items-end"
          >
            <Link
              href="/accomodation"
              className="w-full bg-red-800 text-white text-center font-bold rounded-lg py-3 shadow-md hover:bg-red-700 transition"
            >
              Check Availability
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
