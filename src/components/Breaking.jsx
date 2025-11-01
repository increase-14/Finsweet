import React from "react";
import img from "../assets/Image2.png";

const Breaking = () => {
  return (
    <div className="pt-[50px] pb-[50px] pl-24 pr-24">
      <div className="flex justify-evenly items-center">
        <div>
          <h1 className="text-[#232536] text-[48px] w-[500px]">
            Breaking the code How did we build our Figma plugin
          </h1>
          <p className="w-[550px] pt-[30px] pb-[30px]">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The Maker
            is a decentralized. We aim to attain the.
          </p>
          <img src={img} alt="" />
        </div>
        <div className="w-[600px] h-[738px] bg-[#FFDFC6] rounded-2xl shadow-2xl flex flex-col justify-center items-center px-12 py-16">
          <h2 className="text-[#232536] text-[40px] font-bold text-center leading-tight mb-6">
            Great Design Expectations
          </h2>
          <p className="text-[#232536] text-[18px] text-center leading-relaxed mb-4 w-[420px]">
            Prejudice in digital products is becoming more visible as technology
            shapes the way we interact. Designers must embrace inclusion and
            accessibility to create fair and delightful experiences for
            everyone.
          </p>
          <p className="text-[#232536] text-[18px] text-center leading-relaxed mb-4 w-[420px]">
            In the coming year, the focus will be on human-centered solutions
            and intuitive design systems that adapt to users’ needs.
          </p>
          <button className="mt-6 bg-[#232536] text-white px-8 py-3 rounded-full text-[16px] font-medium hover:bg-[#3a3b5a] transition-all duration-300">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Breaking;
