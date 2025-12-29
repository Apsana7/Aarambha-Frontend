"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import image1 from "../../../public/food1.jpg";
import image2 from "../../../public/decoration.jpg";
import image3 from "../../../public/pool.jpg";
import image4 from "../../../public/fooditem1.jpg";
import { BsCameraFill } from "react-icons/bs";

export default function Gallery() {
  const items = [
    { imgs: image1, caption: "@AARAMBHARESORT" },
    { imgs: image2, caption: "@AARAMBHARESORT" },
    { imgs: image3, caption: "@AARAMBHARESORT" },
    { imgs: image4, caption: "@AARAMBHARESORT" },
  ];

  return (
    <div className="bg-white w-full py-16 flex flex-col gap-10 items-center text-center">

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-11/12 md:w-9/12">
        {items.map((val, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
          >
            <div className="overflow-hidden rounded-lg shadow-lg">
              <Image
                src={val.imgs}
                alt="Gallery"
                className="w-60 h-56 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-gray-700 text-sm mt-3 tracking-widest flex items-center gap-1">
              <span className="text-lg"><BsCameraFill /></span> {val.caption}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.p
        className="text-gray-600 mb-2 text-base md:text-lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        Visit <span className="font-semibold text-red-800">@AarambhaResort</span> and{" "}
        <span className="font-semibold text-red-800">#AarambhaResort</span> to discover
        unforgettable guest experiences at Aarambha Resort.
      </motion.p>
    </div>
  );
}
