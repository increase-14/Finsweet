import React from "react";
import photo from "../assets/Image.png"
import logos from "../assets/logos.svg"


const Hero = () => {
  return (
    <div className="bg-[#232536] pt-[50px]">
      <div className="flex justify-evenly items-center">
      <div>
        <h1 className="w-[550px] text-[56px] text-white">
          Transform Your Idea Into Reality with Finsweet
        </h1>
        <p className="text-white w-[450px] pt-10 pb-10">
          The entire Finsweet team knows what's good with Webflow and you can
          too with 1 week and a good attitude.
        </p>
        <button className="bg-[#444CFC] w-[170px] h-[65px] text-white">Request Quote</button>
      </div>
      <img src={photo} alt="" />
      </div>
      <div className="flex justify-center pt-[50px]">
        <img src={logos} alt="" />
      </div>
    </div>
  );
};

export default Hero;
