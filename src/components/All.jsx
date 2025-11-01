import React from "react";
import img from "../assets/Image2.png";

const All = () => {
  return (
    <div className="pt-[50px] pb-[50px] pl-24 pr-24 bg-[#F9F9F9]">
        <h1 className="text-[48px]">All posts</h1>
      <div className="max-w-[1200px] mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
          <img src={img} alt="" className="w-full h-[240px] object-cover" />
          <div className="p-6">
            <h2 className="text-[#232536] text-[20px] font-semibold mb-3">
              We aim to attain the greatest satisfaction for our clients
            </h2>
            <p className="text-gray-500 text-[16px] leading-relaxed">
              It is a long established fact that a reader will be distracted by
              the readable content of a page.
            </p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
          <img src={img} alt="" className="w-full h-[240px] object-cover" />
          <div className="p-6">
            <h2 className="text-[#232536] text-[20px] font-semibold mb-3">
              We aim to attain the greatest satisfaction for our clients
            </h2>
            <p className="text-gray-500 text-[16px] leading-relaxed">
              It is a long established fact that a reader will be distracted by
              the readable content of a page.
            </p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
          <img src={img} alt="" className="w-full h-[240px] object-cover" />
          <div className="p-6">
            <h2 className="text-[#232536] text-[20px] font-semibold mb-3">
              We aim to attain the greatest satisfaction for our clients
            </h2>
            <p className="text-gray-500 text-[16px] leading-relaxed">
              It is a long established fact that a reader will be distracted by
              the readable content of a page.
            </p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
          <img src={img} alt="" className="w-full h-[240px] object-cover" />
          <div className="p-6">
            <h2 className="text-[#232536] text-[20px] font-semibold mb-3">
              We aim to attain the greatest satisfaction for our clients
            </h2>
            <p className="text-gray-500 text-[16px] leading-relaxed">
              It is a long established fact that a reader will be distracted by
              the readable content of a page.
            </p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
          <img src={img} alt="" className="w-full h-[240px] object-cover" />
          <div className="p-6">
            <h2 className="text-[#232536] text-[20px] font-semibold mb-3">
              We aim to attain the greatest satisfaction for our clients
            </h2>
            <p className="text-gray-500 text-[16px] leading-relaxed">
              It is a long established fact that a reader will be distracted by
              the readable content of a page.
            </p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300">
          <img src={img} alt="" className="w-full h-[240px] object-cover" />
          <div className="p-6">
            <h2 className="text-[#232536] text-[20px] font-semibold mb-3">
              We aim to attain the greatest satisfaction for our clients
            </h2>
            <p className="text-gray-500 text-[16px] leading-relaxed">
              It is a long established fact that a reader will be distracted by
              the readable content of a page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default All;
