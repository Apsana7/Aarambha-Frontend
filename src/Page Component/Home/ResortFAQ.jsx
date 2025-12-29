"use client";

import bdy1 from "../../../public/hotelview2.jpg";
import Image from "next/image";
import { useState } from "react";
import { IoChevronDown, IoChevronUp } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

export default function ResortFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What amenities are available at the resort?",
      answer:
        "Our resort offers luxurious rooms, a swimming pool, spa services, fine dining, fitness center, and guided local tours to enhance your stay.",
    },
    {
      question: "What are the check-in and check-out times?",
      answer:
        "Check-in starts at 2:00 PM and check-out is until 12:00 PM. Early check-in and late check-out are available upon request.",
    },
    {
      question: "Do you provide airport transfer services?",
      answer:
        "Yes, we offer both one-way and round-trip airport transfer services at an additional cost. Please contact our reception for arrangements.",
    },
    {
      question: "Are pets allowed at the resort?",
      answer:
        "We love pets, but currently, our resort does not accommodate animals for the comfort of all our guests.",
    },
  ];

  return (
    <div className="w-full h-auto lg:h-[70vh] flex flex-col items-center justify-center px-4 sm:px-6 bg-black/50 py-8 sm:py-12 lg:py-8">
      <div className="max-w-6xl w-full">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-8">

          {/* Image */}
          <motion.div
            className="w-full lg:w-1/2 flex items-center justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1 }}
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
              <Image
                src={bdy1}
                alt="Resort Image"
                className="w-full h-auto rounded-2xl object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            className="w-full lg:w-1/2 flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1 }}
          >
            <div className="rounded-3xl p-4 sm:p-6 md:p-8 text-white w-full max-w-xs sm:max-w-sm md:max-w-lg">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 text-center font-serif text-white">
                Frequently Asked Questions
              </h1>

              <div className="space-y-3 sm:space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <button
                      onClick={() =>
                        setOpenIndex(openIndex === index ? null : index)
                      }
                      className="flex justify-between items-start sm:items-center w-full text-left font-semibold text-sm sm:text-base md:text-lg py-1 sm:py-2 hover:text-red-300 transition-colors"
                    >
                      <span className="text-white pr-3 sm:pr-4 leading-tight sm:leading-normal">
                        {faq.question}
                      </span>
                      {openIndex === index ? (
                        <IoChevronUp className="text-xl sm:text-2xl text-red-400 flex-shrink-0 mt-1 sm:mt-0" />
                      ) : (
                        <IoChevronDown className="text-xl sm:text-2xl text-red-400 flex-shrink-0 mt-1 sm:mt-0" />
                      )}
                    </button>

                    <AnimatePresence>
                      {openIndex === index && (
                        <motion.div
                          key="content"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.5, ease: "easeInOut" }}
                          className="overflow-hidden mt-2"
                        >
                          <p className="text-white/80 text-xs sm:text-sm md:text-base leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
