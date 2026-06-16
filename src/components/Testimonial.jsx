import React from "react";
import SliderComponent from "react-slick/lib/slider";
import "slick-carousel/slick/slick-theme.css";
import Img1 from "../assets/testimonial/bill gates.jpg";
import Img2 from "../assets/testimonial/Elon_Musk.jpg";
import Img3 from "../assets/testimonial/jeff.jpg";
import Img4 from "../assets/testimonial/LarryPage.jpg";
import Img5 from "../assets/testimonial/sundar.jpg";
import Img6 from "../assets/testimonial/tim beners lee.jpg";

const TestimonialDetails = [
  {
    id: 1,
    name: "bill gates",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, autem. Inventore animi officia reprehenderit perferendis. Voluptas, sit quos. Quo esse voluptatem quasi repellat doloribus aspernatur.",
    Img: Img1,
  },
  {
    id: 2,
    name: "elon musk",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, autem. Inventore animi officia reprehenderit perferendis. Voluptas, sit quos. Quo esse voluptatem quasi repellat doloribus aspernatur.",
    Img: Img2,
  },
  {
    id: 3,
    name: "jeff",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, autem. Inventore animi officia reprehenderit perferendis. Voluptas, sit quos. Quo esse voluptatem quasi repellat doloribus aspernatur.",
    Img: Img3,
  },
  {
    id: 4,
    name: "lary page",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, autem. Inventore animi officia reprehenderit perferendis. Voluptas, sit quos. Quo esse voluptatem quasi repellat doloribus aspernatur.",
    Img: Img4,
  },
  {
    id: 5,
    name: "sundar pichchai",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, autem. Inventore animi officia reprehenderit perferendis. Voluptas, sit quos. Quo esse voluptatem quasi repellat doloribus aspernatur.",
    Img: Img5,
  },
  {
    id: 6,
    name: "tim beners lee",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, autem. Inventore animi officia reprehenderit perferendis. Voluptas, sit quos. Quo esse voluptatem quasi repellat doloribus aspernatur.",
    Img: Img6,
  },
];

const Testimonial = () => {
  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const Slider = SliderComponent.default || SliderComponent;

  return (
    <div className="mt-14 mb-12">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto font-noto capitalize">
          <p data-aos="fade-up" className="text-primary text-sm">
            what our customer say
          </p>
          <h1 className="text-3xl font-bold">testimonials</h1>
          <p className="text-xs text-gray-400" data-aos="fade-up">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Dignissimos, minus!
          </p>
        </div>

        {/* Body Section */}
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TestimonialDetails.map((details) => (
              /* Slide Shell: Handles spacing gap safely using padding */
              <div key={details.id} className="px-3 outline-none">
                {/* Visual Card Wrapper */}
                <div className="flex flex-col gap-4 shadow-lg py-8 px-6 rounded-xl capitalize dark:bg-gray-800 bg-orange-100 min-h-[340px]">
                  <div className="my-6 relative">
                    {/* Image Section */}
                    <div className="mb-4">
                      <img
                        src={details.Img}
                        alt={details.name}
                        className="rounded-full w-20 h-20 object-cover"
                      />
                    </div>
                    {/* Content Section */}
                    <div className="flex flex-col items-center gap-4">
                      <div className="space-y-3">
                        <p className="text-xs text-gray-500">{details.text}</p>
                        <h1 className="text-xl font-bold text-black/80 dark:text-light font-logoster">
                          {details.name}
                        </h1>
                      </div>
                    </div>
                    {/* Background Quote Mark */}
                    <p className="text-black/20 text-9xl font-noto absolute top-0 right-0 select-none pointer-events-none">
                      "
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;

