import React from "react";
import phot from "../assets/phot.svg"
import phot2 from "../assets/phot2.svg"


const News = () => {
  return (
    <div className="bg-[#ECF8F9] pl-24 pr-24 pt-[50px] pb-[50px]">
      <div>
        <h1 className="text-[#232536] text-[48px]">Read our latest blogs & news</h1>
      </div>
      <div className="flex justify-between mt-[50px]">
        <img src={phot} alt="" />
        <img src={phot2} alt="" />
      </div>
    </div>
  );
};

export default News;
