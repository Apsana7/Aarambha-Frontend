"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ImageGallery({ images }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((val, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.2 }}
          className="relative w-full h-64 overflow-hidden rounded-xl shadow-lg cursor-pointer group"
        >
          <Image
            src={val.image}
            alt="room"
            fill
            className="object-cover w-full h-full rounded-xl transform transition-transform duration-500 group-hover:scale-105"
          />
          {/* Optional subtle overlay on hover */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-xl"></div>
        </motion.div>
      ))}
    </div>
  );
}
