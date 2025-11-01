import React from "react";
import black from "../assets/black.svg";
import logotips from "../assets/logotip.svg";


const Footer = () => {
  return (
    <div>
     <div className="pt-[50px] pb-[50px] pl-24 pr-24">
     <div className="flex justify-center py-10">
        <div className="bg-[#666DFF] w-[99%] h-[333px] rounded-2xl shadow-lg flex flex-col justify-center items-center">
          <div className="flex justify-evenly items-center w-full max-w-[1100px] px-6">
            <div>
              <h1 className="w-[450px] text-[36px] leading-tight font-semibold text-white">
                Subscribe our Newsletter <br /> to get Latest Updates.
              </h1>
            </div>
            <div className="flex items-center bg-white rounded-full overflow-hidden shadow-md w-[400px]">
              <input
                type="text"
                placeholder="Paresh@Pixeto.com"
                className="flex-1 px-5 py-3 text-gray-700 outline-none placeholder-gray-400"
              />
              <button className="bg-[#232536] text-white px-6 py-3 font-medium hover:bg-[#1d1e3d] transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-between rounded-2xl shadow-md p-12">
        <div className="flex flex-col justify-center space-y-4">
          <h1 className="text-[#232536] text-[48px] font-bold leading-tight w-[400px]">
            Let's make something special
          </h1>
          <h2 className="text-[#232536] text-[24px] font-medium">
            Let's talk!
          </h2>
        </div>

        <div className="flex flex-wrap gap-16">
          <div>
            <h3 className="text-[20px] font-semibold text-[#232536] mb-3">
              Home
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>Service</li>
              <li>Company</li>
              <li>Career</li>
              <li>News</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[20px] font-semibold text-[#232536] mb-3">
              Service
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>Web Development</li>
              <li>Testing</li>
              <li>Consulting</li>
              <li>Cloud</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[20px] font-semibold text-[#232536] mb-3">
              Resources
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li>About Us</li>
              <li>Privacy Policy</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>
     </div>
      <div className="bg-[#FFE6D2] pt-[30px] pb-[30px] pl-20 pr-20 flex justify-between">
        <div className="flex gap-5">
            <img src={black} alt="" />
            <h1>©2021 Finsweet</h1>
        </div>
        <img src={logotips} alt="" />
      </div>
    </div>
  );
};

export default Footer;
