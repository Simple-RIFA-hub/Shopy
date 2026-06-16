import React from "react";
import img1 from "../assets/sales.png";
import img2 from "../assets/shopping woman.png";
import img3 from "../assets/couple-shopping.png";

// Remember to import these in your index.js, main.jsx, or App.jsx:
import SliderComponent from "react-slick/lib/slider";
import "slick-carousel/slick/slick-theme.css";

const SLIDER_DATA = [
  {
    id: 1,
    img: img1,
    title: "Upto 50% off on all products",
    altText: "Promotional sales banner showing discounts",
    description:
      "Don't miss out on our amazing sale! Enjoy up to 50% off on all products. Shop now and save big on your favorite items. Limited time offer, so hurry and grab the best deals before they're gone!",
  },
  {
    id: 2,
    img: img2,
    title: "Discover the latest trends in fashion",
    altText: "Woman carrying shopping bags demonstrating new fashion trends",
    description:
      "Explore our collection of the latest fashion trends and elevate your style. From chic clothing to trendy accessories, we have everything you need to stay ahead in the fashion game. Shop now and discover your new favorite looks!",
  },
  {
    id: 3,
    img: img3,
    title: "Shop with confidence and convenience",
    altText: "Happy couple smiling while shopping together online",
    description:
      "Experience the ease of shopping with us! Enjoy a seamless and secure shopping experience, with a wide range of products at your fingertips. Shop with confidence and convenience, knowing that we prioritize your satisfaction and provide excellent customer service. Start shopping today!",
  },
];

const Heroic = ({handlePopUp}) => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };
   const Slider = SliderComponent.default || SliderComponent;

  return (
    <section className="relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-200 dark:bg-gray-800 dark:text-white flex items-center justify-center">
      {/* Decorative background shape */}
      <div className="absolute -top-1/2 right-0 w-[700px] h-[700px] bg-orange-200 rounded-3xl rotate-45 z-0 pointer-events-none opacity-60 dark:opacity-20" />
      
      {/* Main Container */}
      <div className="container mx-auto px-4 pb-8 sm:pb-0 z-10">
        <Slider {...settings}>
          {SLIDER_DATA.map((item) => (
            <div key={item.id} className="outline-none focus:outline-none">
              <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-6 sm:gap-4">
                
                {/* Left Column: Text Content */}
                <div className="flex flex-col gap-4 justify-center pt-14 sm:pt-0 text-center sm:text-left order-2 sm:order-1">
                  <h1 
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-white"
                    data-aos="zoom-out" 
                    data-aos-once="true" 
                    data-aos-duration="500"
                  >
                    {item.title}
                  </h1>
                  <p 
                    className="leading-relaxed text-sm text-gray-600 dark:text-gray-300 max-w-xl mx-auto sm:mx-0"
                    data-aos="fade-up" 
                    data-aos-duration="500" 
                    data-aos-delay="100"
                  >
                    {item.description}
                  </p>
                  <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="200">
                    <button 
                      onClick={handlePopUp}
                      className="bg-orange-500 text-white py-2 px-6 capitalize transition-transform duration-300 hover:scale-105 rounded-full font-medium shadow-md hover:shadow-lg active:scale-95"
                    >
                      order now
                    </button>
                  </div>
                </div>

                {/* Right Column: Image Wrapper */}
                <div className="order-1 sm:order-2 pt-10 sm:pt-0 flex justify-center items-center">
                  <div className="relative z-10" data-aos="zoom-in" data-aos-once="true">
                    <img
                      src={item.img}
                      alt={item.altText}
                      className="w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] lg:w-[450px] lg:h-[450px] object-contain mx-auto drop-shadow-xl select-none"
                    />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Heroic;
