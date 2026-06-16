import React from "react";
import Navbar from "../src/components/Navbar";
import Heroic from "./components/Heroic";
import Products from "./components/Products";
import Selling from "./components/Selling";
import Banner from "./components/Banner";
import Subscribe from "./components/Subscribe";
import TopProducts from "./components/TopProducts";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";

import AOS from "aos";
import "aos/dist/aos.css";
import Popup from "./components/Popup";

const App = () => {

  const [OrderPopUp, SetOrderPopUp] = React.useState(false)

  const handlePopUp = () => {
    SetOrderPopUp(!OrderPopUp)
  }



  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);
  return (
    <>
      <div className="bg-white dark:bg-gray-900 dark:text-white duration-200"></div>
      <Navbar handlePopUp={handlePopUp}/>
      <Heroic handlePopUp={handlePopUp}/>
      <Products />
      <Selling handlePopUp={handlePopUp}/>
      <Banner />
      <Subscribe />
      <TopProducts />
      <Testimonial />
      <Footer />
      <Popup OrderPopUp={OrderPopUp} SetOrderPopUp={SetOrderPopUp}/>
    </>
  );
};

export default App;
