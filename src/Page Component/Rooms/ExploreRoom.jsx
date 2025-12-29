"use client";
import Image from "next/image";
import { Great_Vibes } from "next/font/google";
import { motion } from "framer-motion";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
});

export default function ExploreRoom() {
  const images = [
    {
      image: '/room3.jpg',
      title: "Deluxe King Room",
      description: "Spacious room with a king-sized bed, modern decor, city view, and complimentary breakfast.",
      cost: "Rs. 3000",
      beds: 2,
      time: "/night"
    },
    {
      image: '/room2.jpg',
      title: "Executive Suite",
      description: "Luxurious suite featuring a private lounge area, balcony, and access to the executive club.",
      cost: "Rs. 3000",
      beds: 4,
      time: "/night"
    },
    {
      image: '/room3.jpg',
      title: "Family Room",
      description: "Perfect for families, offering two queen beds, a large seating area, and a scenic pool view.",
      cost: "Rs. 3000",
      beds: 2,
      time: "/night"
    },
    {
      image: '/room4.jpg',
      title: "Ocean View Room",
      description: "Enjoy breathtaking ocean views from this elegant room with a private balcony and cozy interiors.",
      cost: "Rs. 3000",
      beds: 2,
      time: "/night"
    },
    {
      image: '/room3.jpg',
      title: "Presidential Suite",
      description: "The ultimate luxury experience with a private jacuzzi, dining area, and panoramic city views.",
      cost: "Rs. 3000",
      beds: 2,
      time: "/night"
    },
    {
      image: '/room4.jpg',
      title: "Standard Twin Room",
      description: "Comfortable and affordable option with twin beds, modern bathroom, and all essential amenities.",
      cost: "Rs. 3000",
      beds: 2,
      time: "/night"
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } }
  };

  return (
    <div className='bg-white h-full flex flex-col justify-center items-center py-22 p-8'>
      {/* Section Titles */}
      <motion.div
        className="w-full relative flex flex-col items-center justify-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={titleVariants}
      >
        <h1
          className={`${greatVibes.className} lg:text-7xl text-5xl absolute text-red-800 -top-6 lg:-top-10 italic`}
        >
          Explore
        </h1>
        <h2
          className="text-4xl text-gray-400"
          style={{ fontFamily: "Times New Roman, Times, serif" }}
        >
          Hotel Master's Rooms
        </h2>
      </motion.div>

      {/* Room Cards */}
      <div className='grid lg:p-4 mb-12 sm:grid-cols-3 lg:grid-cols-2 w-11/12 lg:gap-0 gap-10 lg:w-10/12 mx-auto mt-12'>
        {images.map((val, i) => (
          <motion.div
            key={i}
            className='group rounded-xl lg:rounded-none overflow-hidden hover:border-gray-400 transition-all duration-300'
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
            transition={{ delay: i * 0.2 }}
          >
            <div className={`grid lg:grid-cols-2 gap-10 lg:gap-0 justify-center bg-gray-100 items-center`}>
              <div className={`flex flex-col ${i < 2 || (i > 3 && i < 6) ? "lg:order-first" : "lg:order-last"} justify-center items-start p-4 gap-3`}>
                <div className='text-lg font-serif font-bold'>{val.title}</div>
                <div className='text-gray-500'>{val.description}</div>
                <div className="flex flex-col items-center justify-between h-full gap-2">
                  <div className="flex items-center gap-2 font-semibold">
                    Number of beds: <span className="text-red-800 text-sm font-medium mt-1">{val.beds}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <div className='text-red-800 text-2xl font-medium'>{val.cost}</div>
                    <div className="text-red-800 text-sm">{val.time}</div>
                  </div>
                </div>
              </div>

              <div className='h-64 overflow-hidden w-full'>
                <Image
                  className='w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:scale-110'
                  src={val.image}
                  alt={val.title}
                  width={500}
                  height={350}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
