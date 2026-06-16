import React from "react";
import logo from "../assets/logo.png";
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import Darkmode from "./Darkmode";

const Menu = [
  { id: 1, name: "home", link: "/#" },
  { id: 2, name: "top rated", link: "/#" },
  { id: 3, name: "mens wear", link: "/#" },
  { id: 4, name: "kids wear", link: "/#" },
  { id: 5, name: "electronics", link: "/#" },
];
const SubMenu = [
  { id: 1, name: "trending products", link: "/#" },
  { id: 2, name: "best sellers", link: "/#" },
  { id: 3, name: "new arrivals", link: "/#" },
];

const Navbar = ({handlePopUp}) => {
  return (
    <>
      <div className="bg-orange-200 shadow-md dark:bg-slate-900 dark:text-zinc-50 fixed top-0 z-50 w-full  ">
        <div
          className="container py-1 px-2 mx-auto flex items-center justify-between 
        
         font-noto"
        >
          {/*Logo */}
          <div>
            <a href="#" className="logo flex items-center gap-2 font-noto">
              <img src={logo} alt="Logo" className="w-12 " />
              <p className="text-2xl sm:text-3xl font-semibold">
                <span className="text-orange-500 font-extrabold capitalize font-logoster">
                  s
                </span>
                hop
                <span className="text-green-500 text-extrabold capitalize font-logoster">
                  y
                </span>
              </p>
            </a>
          </div>
          {/*search bar*/}
          <div className="flex justify-between gap-4 items-center">
            <div className="group relative hidden sm:block">
              <input
                type="text"
                placeholder="Search...."
                className="w-[200px] group-hover:w-[320px] py-1 px-2 rounded-full focus:outline-none focus:border-orange-400 border border-grey-400 shadow-md dark:bg-gray-300 dark:text-white dark:focus:border-gray-400   transition-all duration-300"
              />
              <IoMdSearch className="absolute top-1/2 right-3 -translate-y-1/2 group-hover:text-orange-400 text-xl text-gray-400" />
            </div>
            {/*cart */}
            <div>
              <button
                onClick={() => handlePopUp()}
                className="group bg-gradient-to-r from-primary to-secondary px-4 py-1 rounded-full flex items-center gap-3 capitalize text-yellow-100 "
              >
                <span className="group-hover:flex hidden transition-all duration-300">
                  order
                </span>
                <FaCartShopping className="text-xl text-white drop-shadow-lg" />
              </button>
            </div>
            {/*Dark Mode Toggle*/}
            <div>
              <Darkmode />
            </div>
          </div>
        </div>
      </div>

      {/*navbar*/}
      <div className="bg-white shadow-md  dark:bg-slate-800  dark:text-zinc-50 flex justify-center capitalize font-noto fixed top-14 z-50 w-full ">
        <ul className="sm:flex hidden gap-4 items-center">
          {Menu.map((data) => (
            <li key={data.id}>
              <a href={data.link} className="list">
                {data.name}
              </a>
            </li>
          ))}
          {/*dropdown*/}
          <li className="group relative">
            <a
              href="#"
              className="flex items-center gap-[2px] py-2 group-hover:text-primary transition-all duration-200"
            >
              trending
              <span>
                <FaCaretDown className="text-sm transition-all duration-200 group-hover:rotate-180" />
              </span>
            </a>
            <div className="absolute z-[9999]  w-[200px] rounded-md bg-white shadow-md p-2 invisible group-hover:visible dark:bg-slate-300">
              <ul>
                {SubMenu.map((item) => (
                  <li key={item.id}>
                    <a href={item.link} className="list inline-block rounded-md px-2 py-1 hover:bg-red-100 w-full text-black ">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
