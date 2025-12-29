"use client";
import { FaPhoneAlt } from "react-icons/fa";
import { SiMinutemailer } from "react-icons/si";
import { motion } from "framer-motion";

export default function SemiNavBar() {
  return (
    <motion.div
      className='inset-0 bg-black/30 opacity-80 object-cover items-center justify-center py-1 text-white md:flex hidden'
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className='flex items-center text-sm justify-between w-10/12'>
        {/* Phone */}
        <motion.div 
          className='flex gap-1 items-center'
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div><FaPhoneAlt /></div>
          <div>+1235 2355 98</div>
        </motion.div>

        {/* Open hours */}
        <motion.div
          className="tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Open hours: Monday-Sunday 8:00AM-9:00PM
        </motion.div>

        {/* Email */}
        <motion.div 
          className='flex gap-1 items-center'
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
        >
          <div><SiMinutemailer /></div>
          <div>youremail@email.com</div>
        </motion.div>
      </div>
    </motion.div>
  )
}
