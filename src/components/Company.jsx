import React from "react";
import photo from "../assets/photo.svg"

const Company = () => {
  return (
    <div>
      <div className="flex justify-evenly items-center pt-[50px] ">
        <div>
          <h1 className="text-[48px] text-[#232536] w-[600px]">
            The company leads entire webdesign process from concept to delivery.
          </h1>
        </div>
        <div>
          <h1 className="text-[36px] text-[#232536]">The Era Of Technology.</h1>
          <p className="text-[#5D5F6D] w-[500px]">
            Through True Rich Attended does no end it his mother since real had
            half every him case in packages enquire we up ecstatic unsatiable
            saw his giving Remain expense you position concluded.
          </p>
        </div>
      </div>
      <div className="flex justify-center pt-[50px] pb-[50px]">
        <img src={photo} alt="" />
      </div>
    </div>
  );
};

export default Company;
