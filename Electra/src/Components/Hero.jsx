import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


import React, { useEffect } from "react";
import Slider from "react-slick";

import headset from "../assets/headset.jpg";
import earbuds from "../assets/earbuds.jpg";
import dslr from "../assets/dslr.jpg";

import AOS from "aos";
import "aos/dist/aos.css";





const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <div
      id="hero"
      className="w-full h-150 lg:h-175"
    >
      <Slider {...settings}>
        {/* SLIDE 1 */}
        <div>
          <div
            className="w-full h-150 lg:h-175 flex flex-col justify-center items-start gap-6 px-5 lg:px-20 bg-cover bg-center"
            style={{ backgroundImage: `url(${dslr})` }}
          >
            <h1
              data-aos="zoom-in"
              className="border border-yellow-500 text-yellow-500 px-6 py-2 rounded-lg text-xl"
            >
              Get upto Discounts 80% off
            </h1>

            <h1
              data-aos="zoom-in"
              data-aos-delay="100"
              className="text-white text-[60px] lg:text-[120px] font-bold uppercase leading-17.5 lg:leading-30"
            >
              DSLR 360 <br /> Camera
            </h1>

            <h1
              data-aos="zoom-in"
              data-aos-delay="150"
              className="text-white text-2xl"
            >
              100% trusted{" "}
              <span className="text-yellow-500 font-semibold">
                Electronics Gadgets
              </span>
            </h1>

            <button
              data-aos="zoom-in"
              data-aos-delay="200"
              className="bg-yellow-500 px-6 py-3 rounded-lg text-black font-semibold"
            >
              ONLINE COLLECTIONS
            </button>
          </div>
        </div>

        {/* SLIDE 2 */}
        <div>
          <div
            className="w-full h-150 lg:h-175 flex flex-col justify-center items-start gap-6 px-5 lg:px-20 bg-cover bg-center"
            style={{ backgroundImage: `url(${earbuds})` }}
          >
            <h1 className="border border-yellow-500 text-yellow-500 px-6 py-2 rounded-lg text-xl">
              Get upto Discounts 80% off
            </h1>

            <h1 className="text-white text-[60px] lg:text-[120px] font-bold uppercase leading-17.5 lg:leading-30">
              Wireless <br /> Earbuds
            </h1>

            <h1 className="text-white text-2xl">
              100% trusted{" "}
              <span className="text-yellow-500 font-semibold">
                Electronics Gadgets
              </span>
            </h1>

            <button className="bg-yellow-500 px-6 py-3 rounded-lg text-black font-semibold">
              ONLINE COLLECTIONS
            </button>
          </div>
        </div>

        {/* SLIDE 3 */}
        <div>
          <div
            className="w-full h-150 lg:h-175 flex flex-col justify-center items-start gap-6 px-5 lg:px-20 bg-cover bg-center"
            style={{ backgroundImage: `url(${headset})` }}
          >
            <h1 className="border border-yellow-500 text-yellow-500 px-6 py-2 rounded-lg text-xl">
              Get upto Discounts 80% off
            </h1>

            <h1 className="text-white text-[60px] lg:text-[120px] font-bold uppercase leading-17.5 lg:leading-30">
              Gaming <br /> Headset
            </h1>

            <h1 className="text-white text-2xl">
              100% trusted{" "}
              <span className="text-yellow-500 font-semibold">
                Electronics Gadgets
              </span>
            </h1>

            <button className="bg-yellow-500 px-6 py-3 rounded-lg text-black font-semibold">
              ONLINE COLLECTIONS
            </button>
          </div>
        </div>
      </Slider>
    </div>
  );
};

export default Hero;
