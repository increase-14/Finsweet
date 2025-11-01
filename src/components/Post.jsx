import React from "react";
import img from "../assets/Image2.png";

const Post = () => {
  return (
    <div className="pt-[50px] pb-[50px] pl-24 pr-24">
        <h1 className="text-[48px] text-[#232536]">Read Recent Post</h1>
      <div className="max-w-[1200px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex items-center justify-center gap-8 bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
          <img
            src={img}
            alt=""
            className="w-[280px] h-[200px] object-cover rounded-lg"
          />
          <div className="max-w-[350px]">
            <h1 className="text-[#232536] text-[22px] font-semibold leading-snug hover:text-[#666DFF] transition-colors duration-300 cursor-pointer">
              Today’s best design trends for digital products
            </h1>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
          <img
            src={img}
            alt=""
            className="w-[280px] h-[200px] object-cover rounded-lg"
          />
          <div className="max-w-[350px]">
            <h1 className="text-[#232536] text-[22px] font-semibold leading-snug hover:text-[#666DFF] transition-colors duration-300 cursor-pointer">
              Minimalist UX ideas to improve your product’s usability
            </h1>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
          <img
            src={img}
            alt=""
            className="w-[280px] h-[200px] object-cover rounded-lg"
          />
          <div className="max-w-[350px]">
            <h1 className="text-[#232536] text-[22px] font-semibold leading-snug hover:text-[#666DFF] transition-colors duration-300 cursor-pointer">
              Designing digital experiences that feel human
            </h1>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition-all duration-300">
          <img
            src={img}
            alt=""
            className="w-[280px] h-[200px] object-cover rounded-lg"
          />
          <div className="max-w-[350px]">
            <h1 className="text-[#232536] text-[22px] font-semibold leading-snug hover:text-[#666DFF] transition-colors duration-300 cursor-pointer">
              How to balance creativity and usability in UI design
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Post;
