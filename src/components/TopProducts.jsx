import React from "react";

import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import img5 from "../assets/5.png";
import img6 from "../assets/6.png";
import { FaStar } from "react-icons/fa6";

const ProductList = [
  {
    id: 1,
    Image: img1,
    title: "woman ethnic",
    color: "Red",
    rating: 4.5,
    aosDelay: "0",
  },
  {
    id: 2,
    Image: img2,
    title: "woman western",
    color: " White",
    rating: 4.0,
    aosDelay: "200",
  },
  {
    id: 3,
    Image: img3,
    title: "goggles",
    color: "Blue",
    rating: 5.0,
    aosDelay: "400",
  },
  {
    id: 4,
    Image: img4,
    title: "printed t-shirts",
    color: "Beige",
    rating: 4.1,
    aosDelay: "600",
  },
  {
    id: 5,
    Image: img5,
    title: "beach top",
    color: "pink",
    rating: 4.0,
    aosDelay: "800",
  },
  {
    id: 6,
    Image: img6,
    title: "fashion crop",
    color: "violet",
    rating: 5.0,
    aosDelay: "1000",
  },
];

const TopProducts = () => {
  return (
    <div>
      <div className="container font-noto">
        {/*header section*/}
        <div className="text-center mb-10 max-w-[600px] mx-auto capitalize space-y-1">
          <p className="text-primary " data-aos="fade-up">
            top selling products for you
          </p>
          <h1 className="text-3xl  font-noto font-bold" data-aos="fade-up">
            top selling products
          </h1>
          <p className="text-xs text-gray-400" data-aos="fade-up">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
            eveniet sequi laudantium quia possimus adipisci.
          </p>
        </div>
        {/*body section*/}
        <div>
          <div>
            {/*card section*/}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 ">
              {ProductList.map((data) => (
                <div
                  data-aos="fade-up"
                  data-aos-delay={data.aosDelay}
                  key={data.id}
                  className="space-y-3 rounded-md"
                >
                  <img
                    src={data.Image}
                    alt={data.title}
                    className="w-full h-[220px] object-cover  "
                  />
                  <h3 className="font-semibold capitalize">{data.title}</h3>
                  <p className="text-sm text-gray-600 capitalize">
                    {data.color}
                  </p>
                  <div className="flex items-center gap-2">
                    <FaStar className="text-yellow-400" />
                    <span>{data.rating}</span>
                  </div>
                </div>
              ))}
            </div>
            {/*button section */}
            <div className="flex justify-center">
              <button className="text-center mt-10 cursor-pointer bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-lg">
                view all products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
