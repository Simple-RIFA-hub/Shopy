import React from "react";
import Img1 from "../assets/st1.png";
import Img2 from "../assets/st2.png";
import Img3 from "../assets/st3.png";
import { FaStar } from "react-icons/fa6";

const ProductList = [
  {
    id: 1,
    name: "formal shirt",
    img: Img1,
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia, sequi.",
  },
  {
    id: 2,
    name: "casual wear",
    img: Img2,
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia, sequi.",
  },
  {
    id: 3,
    name: "printed shirt",
    img: Img3,
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia, sequi.",
  },
];

const Selling = ({handlePopUp}) => {
  return (
    <div>
      <div className="container">
        {/*header secton*/}
        <div className="text-left mb-14 mx-auto capitalize space-y-1">
          <p className="text-primary mt-5" data-aos="fade-up">
            top rated products for you
          </p>
          <h1 className="text-3xl  font-noto font-bold" data-aos="fade-up">
            best products
          </h1>
          <p className="text-xs text-gray-400" data-aos="fade-up">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
            eveniet sequi laudantium quia possimus adipisci.
          </p>
        </div>
        {/*body section*/}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
          {ProductList.map((item) => (
            <div
              key={item.id}
              data-aos="zoom-in"
              className="rounded-2xl bg-white dark:bg-slate-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-[300px] cursor-pointer"
            >
              {/*image section */}
              <div className="h-[100px] gap-1 ">
                <img
                  src={item.img}
                  alt={item.name}
                  className="max-w-[140px] block mx-auto transform -translate-y-8 group-hover:scale-105 duration-300 drop-shadow-md"
                />
              </div>
              {/*details section */}
              <div className="p-5 text-center">
                {/*star rating*/}
                <div className="flex justify-center items-center gap-1">
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                </div>

                <h1 className="text-xl font-bold font-logoster capitalize">
                  {item.name}
                </h1>
                <p className="text-xs text-gray-400 group-hover:text-white duration-300 line-clamp-2">
                  {item.description}
                </p>
                <button className="bg-primary text-white py-1 px-4 capitalize mt-4 duration-300 hover:scale-105 rounded-full group-hover:text-primary group-hover:bg-white" onClick={handlePopUp} >
                  order now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Selling;
