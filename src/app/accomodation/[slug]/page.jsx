"use client";

import React from "react";
import room1 from "../../../../public/room1.jpg";
import room2 from "../../../../public/room2.jpg";
import room3 from "../../../../public/room3.jpg";
import room4 from "../../../../public/room1.jpg";
import person1 from "../../../../public/Person1.jpg";
import person2 from "../../../../public/Person2.jpg";
import person3 from "../../../../public/Person4.jpg";
import person4 from "../../../../public/Person5.jpg";

import Banner from "./components/Banner";
import ImageGallery from "./components/ImageGallery";
import Amenities from "./components/Amenities";
import Reviews from "./components/Reviews";
import Suggestions from "./components/Suggestions";
import OverviewAndForm from "./components/OverviewAndForm";

import { motion } from "framer-motion";

const images = [
  { image: room1 },
  { image: room2 },
  { image: room3 },
  { image: room4 },
];

const roomData = {
  "deluxe-room": {
    title: "Deluxe Room",
    banner: "/room1.jpg",
    description: `Experience comfort and luxury in our well-appointed rooms, designed for relaxation and tranquility.
Each room features modern amenities, cozy furnishings, and stunning views of the surroundings.
Perfect for a peaceful getaway, our rooms ensure a memorable stay for every guest.`,
    size: "105 m²",
    guests: "Up to 2 guests",
    bed: "Queen bed",
    images: [room1, room2, room3],
    price: "3000",
    rating: 4.8,
  },
  "deluxe-suite-room": {
    title: "Deluxe Suite Room",
    banner: "/bg2.jpg",
    description: `Our Deluxe Suite Room is a luxurious space with refined interiors and exceptional comfort.`,
    size: "135 m²",
    guests: "Up to 3 guests",
    bed: "King bed",
    images: [room1, room2, room3],
    price: "3000",
    rating: 4.9,
  },
  "presidential-suite-king": {
    title: "Aarambha Suite King",
    banner: "/bg3.jpg",
    description: `Experience the pinnacle of luxury in our Presidential Suite with panoramic views.`,
    size: "180 m²",
    guests: "Up to 4 guests",
    bed: "King bed",
    images: [room1, room2, room3],
    price: "3000",
    rating: 5.0,
  },
};

const reviews = [
  {
    image: person1,
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    date: "2024-01-15",
    comment: "Absolutely stunning room!",
  },
  {
    image: person2,
    id: 2,
    name: "Michael Chen",
    rating: 4,
    date: "2024-01-10",
    comment: "Great experience overall.",
  },
  {
    image: person3,
    id: 3,
    name: "Emma Lee",
    rating: 5,
    date: "2024-01-12",
    comment: "Loved every detail of the room.",
  },
  {
    image: person4,
    id: 4,
    name: "John Doe",
    rating: 4,
    date: "2024-01-08",
    comment: "Comfortable stay with great amenities.",
  },
];

export default function RoomPage({ params }) {
  const { slug } = params;
  const room = roomData[slug];

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-3xl font-bold text-red-800">Room Not Found</h1>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      {/* Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Banner room={room} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col gap-16">
        {/* Image Gallery */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <ImageGallery images={images} />
        </motion.div>

        {/* Overview & Form */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <OverviewAndForm room={room} />
        </motion.div>

        {/* Amenities */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Amenities />
        </motion.div>

        {/* Reviews */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Reviews reviews={reviews} rating={room.rating} />
        </motion.div>

        {/* Suggestions */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Suggestions roomData={roomData} slug={slug} />
        </motion.div>
      </div>
    </div>
  );
}
