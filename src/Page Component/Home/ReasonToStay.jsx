"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import img1a from "../../../public/bg.jpg";
import img1b from "../../../public/bg3.jpg";
import img2a from "../../../public/room3.jpg";
import img2b from "../../../public/room2.jpg";
import img3a from "../../../public/fooditem1.jpg";
import img3b from "../../../public/food1.jpg";
import { Great_Vibes } from "next/font/google";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
});

export default function ReasonToStay() {
  const cards = [
    {
      image: img1a,
      hoverImage: img1b,
      title: "Prime location",
      desc: "Surrounded by lush greenery and breathtaking mountain views, Arambha offers the perfect blend of peace and natural beauty.",
    },
    {
      image: img2a,
      hoverImage: img2b,
      title: "Luxury and comfort",
      desc: "Elegant rooms and suites designed for total relaxation.",
    },
    {
      image: img3a,
      hoverImage: img3b,
      title: "Exquisite Dining",
      desc: "Savor fresh, flavorful cuisine prepared with care.",
    },
  ];

  /* Stagger container */
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  /* Card animation (different from previous section) */
  const cardAnim = {
    hidden: {
      opacity: 0,
      y: 60,
      rotateX: 8,
    },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="w-full h-full bg-white flex flex-col py-20 gap-10 items-center justify-center">

      {/* Heading */}
      <div className="w-full relative flex flex-col items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8 }}
          className={`${greatVibes.className} lg:text-7xl text-5xl absolute text-red-800 -top-6 lg:-top-10 italic`}
        >
          Stay
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-4xl text-gray-400"
          style={{ fontFamily: "Times New Roman, Times, serif" }}
        >
          Your Perfect Stay, Our Promise
        </motion.h2>
      </div>

      {/* Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-3 py-10 gap-8 w-10/12 mx-auto"
      >
        {cards.map((card, index) => (
          <motion.div
            key={index}
            variants={cardAnim}
            whileHover={{
              y: -10,
              boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
            }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="relative rounded-2xl overflow-hidden shadow-lg group h-[450px]"
          >
            {/* Default image */}
            <Image
              src={card.image}
              alt={card.title}
              fill
              className="object-cover transition-opacity duration-500 group-hover:opacity-0"
            />

            {/* Hover image */}
            <Image
              src={card.hoverImage}
              alt="hover image"
              fill
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute bottom-6 left-6 right-6 text-white"
            >
              <h3 className="text-2xl font-semibold mb-2">{card.title}</h3>
              <p className="text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
