"use client";
import React from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

export default function AboutSection() {
  const stats = [
    { end: 50, label: "MENUS/DISH" },
    { end: 20, label: "STAFFS" },
    { end: 15000, label: "HAPPY CUSTOMERS" },
  ];

  const imageLeftVariants = {
    hidden: { x: -100, opacity: 0, rotate: -5 },
    visible: { x: 0, opacity: 1, rotate: 0, transition: { duration: 1 } },
  };

  const imageRightVariants = {
    hidden: { x: 100, opacity: 0, rotate: 5 },
    visible: { x: 0, opacity: 1, rotate: 0, transition: { duration: 1 } },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.3 } },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: 0.2 + i * 0.2, type: "spring", stiffness: 120 },
    }),
  };

  return (
    <div className="lg:h-lvh opacity-80 bg-black/50 w-full flex items-center justify-center gap-8 py-16">
      <div className="flex flex-col justify-center items-center w-11/18 mx-auto ">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-0 w-full relative">
          <motion.img
            src="/food1.jpg"
            alt=""
            className="lg:absolute h-96 lg:w-64 w-full object-cover z-10 lg:my-8 lg:mx-64 drop-shadow-xl rounded-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={imageLeftVariants}
          />
          <motion.img
            src="/fooditem1.jpg"
            alt=""
            className="relative h-96 lg:h-full object-cover w-full lg:w-60 drop-shadow-x rounded-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={imageRightVariants}
          />

          <motion.div
            className="flex flex-col gap-8 text-white lg:w-96 px-2 mx-auto lg:absolute lg:right-0 lg:top-1/2 transform lg:-translate-y-1/2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={textVariants}
          >
            <div
              className="text-5xl"
              style={{ fontFamily: "Times New Roman, Times, serif" }}
            >
              DINING & CUISINE
            </div>
            <div>
              Guests at The Aarambha can choose to dine at two restaurants on
              the property, or have meals delivered to their rooms. The menu is
              filled with a selection of healthy and delicious meals — with some
              ingredients grown organically in the resort’s garden.
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="flex items-start w-full text-slate-50 mt-12 md:gap-30 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={statVariants}
              className="flex flex-col items-center"
            >
              <CountUp
                start={0}
                end={stat.end}
                duration={2}
                separator=","
                className="text-3xl font-bold text-hora"
              />
              <div className="text-sm font-thin">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
