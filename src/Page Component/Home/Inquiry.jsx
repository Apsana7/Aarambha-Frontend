"use client";

import { useState } from "react";
import ReservationForm from "./ReservationForm";
import { motion } from "framer-motion";

export default function Inquiry() {
  const [openForm, setOpenForm] = useState(false);

  const handleButton = () => setOpenForm(true);

  if (openForm) {
    return (
      <ReservationForm
        blured={() => setOpenForm(false)}
        setOpenForm={setOpenForm}
      />
    );
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1, ease: "easeOut", staggerChildren: 0.3 },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const buttonVariants = {
    hover: { scale: 1.05, y: -3, transition: { yoyo: Infinity, duration: 0.6 } },
  };

  return (
    <motion.div
      className="relative w-screen h-[60vh] flex items-center justify-center text-white overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <motion.h2
          className="text-5xl font-serif mb-6"
          variants={textVariants}
        >
          Make a Reservation
        </motion.h2>

        <motion.p
          className="text-lg mb-8 text-gray-200"
          variants={textVariants}
        >
          If you have any queries or would like to make a reservation, please don’t hesitate to contact us.
        </motion.p>

        <motion.button
          onClick={handleButton}
          className="bg-red-800 cursor-pointer text-white font-semibold px-8 py-3 rounded-md shadow-md hover:bg-gray-200 hover:text-red-800 transition"
          variants={buttonVariants}
          whileHover="hover"
        >
          BOOK NOW
        </motion.button>

        <motion.div
          className="mt-10 text-gray-300"
          variants={textVariants}
        >
          <p className="text-lg">
            Or call us directly <span className="font-semibold">+977 9802322755</span>
          </p>
          <p className="mt-2 text-gray-400">info@aarambharesort.com</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
