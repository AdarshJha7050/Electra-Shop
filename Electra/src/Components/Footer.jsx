import React, { useEffect } from "react";
import client1 from "../assets/client1.png";
import client2 from "../assets/client2.png";
import client3 from "../assets/client3.png";
import client4 from "../assets/client4.png";
import client5 from "../assets/client5.png";
import client6 from "../assets/client6.png";
import pay1 from "../assets/pay-1.jpg";
import pay2 from "../assets/pay-2.jpg";
import pay3 from "../assets/pay-3.jpg";
import pay4 from "../assets/pay-4.jpg";
import { Link } from "react-scroll";
import { FaArrowUp } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: "ease-in-out",
    });
    AOS.refresh();
  }, []);

  return (
    <div
      id="contact"
      className="w-full flex flex-col justify-center items-center"
    >
      {/* 1st box starts here */}
      <div
        data-aos="zoom-in"
        data-aos-delay="100"
        className="w-full bg-purple-700 lg:px-20 px-10 py-8 grid lg:grid-cols-6 grid-cols-2 justify-center items-center gap-10"
      >
        <img
          src={client1}
          alt=""
          className="w-32.5 opacity-70 cursor-pointer hover:opacity-100"
        />
        <img
          src={client2}
          alt=""
          className="w-32.5 opacity-70 cursor-pointer hover:opacity-100"
        />
        <img
          src={client3}
          alt=""
          className="w-32.5 opacity-70 cursor-pointer hover:opacity-100"
        />
        <img
          src={client4}
          alt=""
          className="w-32.5 opacity-70 cursor-pointer hover:opacity-100"
        />
        <img
          src={client5}
          alt=""
          className="w-32.5 opacity-70 cursor-pointer hover:opacity-100"
        />
        <img
          src={client6}
          alt=""
          className="w-32.5 opacity-70 cursor-pointer hover:opacity-100"
        />
      </div>
      {/* 1st box ends here */}


      {/* 2rd box starts here */}
      <div className="w-full lg:px-20 px-5 py-10 bg-gray-100 ">
        <hr className="border-t border-gray-300 py-3" />
        <div className="w-full flex lg:flex-row flex-col justify-between items-center lg:gap-4 gap-10">
          <div className="lg:w-[9%] w-full flex justify-center items-center gap-4">
            <img src={pay1} alt="" className="w-[50%] rounded-lg" />
            <img src={pay2} alt="" className="w-[50%] rounded-lg" />
            <img src={pay3} alt="" className="w-[50%] rounded-lg" />
            <img src={pay4} alt="" className="w-[50%] rounded-lg" />
          </div>
          <div className="lg:w-[60%] w-full flex lg:flex-row flex-col justify-center items-center gap-4 grow">
            <h1 className="text-black font-semibold text-2xl">
              Subscribe Newsletter
            </h1>
            <div>
              <input
                type="email"
                placeholder="Enter Valid email"
                className="lg:w-auto w-full capitalize px-6 py-3 rounded-1-lg"
              />
              <button className="bg-purple-700 lg:w-auto w-full text-white hover:bg-yellow-500 hover:text-black px-6 py-3 rounded-r-lg font-semibold">
                SUBMIT
              </button>
            </div>
          </div>
          <div className="lg:w-[20%] w-full">
            <p className="text-gray-500 lg:text-end text-center ">
              2024 Powered by Debug Entity
            </p>
          </div>
        </div>
      </div>
      {/* 2rd box ends here */}
      {/* scrool to top button */}
      <div id="icon-box" className="bg-purple-700 text-white p-3 rounded-full hover:bg-yellow-500 hover:text-black cursor-pointer fixed bottom-6 right-6">
        <Link to="hero" spy={true} offset={-100} smooth={true}>
        <FaArrowUp className="w-8.75 h-8.75"/>
        </Link>
      </div>
    </div>
  );
};

export default Footer;
