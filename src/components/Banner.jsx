import React from "react";
import banner1 from "../assets/cover-img.png";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";

const Banner = () => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* image section */}
          <div data-aos="zoom-in">
            <img
              src={banner1}
              alt="Cover image"
              className="max-w-[400px] h-[350px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover rounded-xl bg-gradient-to-b from-amber-500 to-yellow-700  dark:bg-gradient-to-t  dark:from-orange-200 dark:to-primary "
            />
          </div>
          {/* text-detail section */}
          <div>
            <div className="flex flex-col justify-center items-center gap-6 sm:pt-0 " data-aos="fade-up">
              <h1 className="font-noto text-3xl sm:text-4xl font-semibold">
                winter sale upto 50% offer
              </h1>
              <p className="text-sm text-gray-500 tracking-wide leading-5" data-aos="fade-up">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Corporis nesciunt ad repellat placeat maiores officiis voluptate
                ullam ut at aliquid. Commodi, eaque assumenda. Odio, dolores!
              </p>
            </div>
            <div className="flex flex-col gap-4 mt-3 capitalize">
              <div className="flex items-center gap-4" data-aos="fade-up">
                <GrSecure className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-violet-200 dark:bg-violet-400 hover:bg-teal-100 hover:text-green-400" />
                <p>quality products</p>
              </div>
              <div className="flex items-center gap-4" data-aos="fade-up">
                <IoFastFood className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-orange-200 dark:bg-orange-400 hover:bg-teal-100 hover:text-green-400" />
                <p>fast delivery</p>
              </div>
              <div className="flex items-center gap-4" data-aos="fade-up">
                <GiFoodTruck className="text-4xl h-12 w-12 shadow-sm p-4 rounded-full bg-yellow-200 dark:bg-yellow-400 hover:bg-teal-100 hover:text-green-400" />
                <p>get offers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
