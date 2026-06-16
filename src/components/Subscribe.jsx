import React from "react";
import Baner from "../assets/banner.jpg";

const BanerImg = {
  backgroundImage: `url(${Baner})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  width: "100%",
  height: "100%",
};

const Subscribe = () => {
  return (
    <div
      data-aos="zoom-in"
      className="bg-gray-100 dark:bg-slate-900 text-white"
      style={BanerImg}
    >
      <div className="container backdrop-blur-sm py-10 ">
        <div className="space-y-6 max-w-xl mx-auto">
          <h1 className="text-2xl !text-center sm:text-left sm:text-4xl font-semibold capitalize">
            get notified about new products
          </h1>
          <input
            type="text"
            placeholder="Enter Your E-mail"
            className="w-full p-3 focus:outline-none"
            data-aos="fade-up"
          />
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
