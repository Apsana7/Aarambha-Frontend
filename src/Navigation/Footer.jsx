"use client";

import { IoHeartSharp } from "react-icons/io5";
import { IoIosMailUnread } from "react-icons/io";
import { IoCall } from "react-icons/io5";
import { GrLocationPin } from "react-icons/gr";
import { BsFacebook } from "react-icons/bs";
import { FaInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";
import Image from "next/image";
import Link from "next/link";
import logo from "../../public/logo-removebg-preview.png";
import { motion } from "framer-motion";

export default function Footer() {
  const links = [
    { name: "About", href: "/about" },
    { name: "Accomodation", href: "/accomodation" },
    { name: "Events", href: "/events" },
    { name: "Blog", href: "/blogs" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <motion.div
      className="w-full bg-gray-900 text-white py-14 px-6"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Logo & About */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-4 items-center">
            <Image src={logo} alt="Aarambha Logo" className="w-16 h-16" />
            <div className="text-3xl font-semibold">Aarambha</div>
          </div>
          <p className="text-gray-400 text-sm">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.
          </p>
          <div className="flex gap-4 mt-4">
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://www.facebook.com"
              className="w-9 h-9 bg-gray-700 flex items-center justify-center rounded-full hover:bg-blue-600 transition-colors duration-300"
            >
              <BsFacebook />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://www.instagram.com"
              className="w-9 h-9 bg-gray-700 flex items-center justify-center rounded-full hover:bg-pink-600 transition-colors duration-300"
            >
              <FaInstagram />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://www.twitter.com"
              className="w-9 h-9 bg-gray-700 flex items-center justify-center rounded-full hover:bg-blue-400 transition-colors duration-300"
            >
              <FaTwitter />
            </motion.a>
          </div>
        </div>

        {/* Useful Links */}
        <div className="flex flex-col gap-4 items-start">
          <div className="text-lg font-semibold">Useful Links</div>
          <div className="flex flex-col gap-2 text-gray-400">
            {links.map((link) => (
              <motion.div
                key={link.href}
                whileHover={{ x: 5, color: "#f87171" }}
                transition={{ type: "spring", stiffness: 120 }}
                className="flex items-center gap-2 cursor-pointer"
              >
                <GoDotFill /> 
                <Link href={link.href}>{link.name}</Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <div className="text-lg font-semibold">Have a Question?</div>
          <div className="flex flex-col gap-2 text-gray-400 text-sm">
            <div className="flex gap-3 items-center">
              <div className="w-6 h-6 bg-white flex items-center justify-center rounded-full">
                <GrLocationPin className="text-red-600" />
              </div>
              <span>Dhawaha Butwal-15</span>
            </div>
            <div className="flex gap-3 items-center">
              <div className="w-6 h-6 bg-white flex items-center justify-center rounded-full">
                <IoCall className="text-red-600" />
              </div>
              <span>9865475235</span>
            </div>
            <div className="flex gap-3 items-center">
              <div className="w-6 h-6 bg-white flex items-center justify-center rounded-full">
                <IoIosMailUnread className="text-red-600" />
              </div>
              <span>info@yourdomain.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <motion.div
        className="text-center text-gray-500 text-sm mt-10 border-t pt-4 flex items-center justify-center gap-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Copyright ©2025 All rights reserved | This template is made with{" "}
        <IoHeartSharp className="text-red-600 inline-block" /> by Apsana
      </motion.div>
    </motion.div>
  );
}
