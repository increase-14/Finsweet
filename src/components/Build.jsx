import React from "react";

const Build = () => {
  return (
    <div className="bg-[#FFE6D2] pt-[50px] pb-[50px] pl-24 pr-24">
      <div>
        <h1 className="text-[48px] text-[#232536] w-[600px]">
          We build software solutions that solve client's business challenges
        </h1>
        <button className="bg-[#444CFC] w-[170px] h-[65px] text-white mt-10">
          Request Quote
        </button>
      </div>
      <div className="flex justify-between mt-[50px]">
        <div className="bg-white w-[405px] h-[335px] pl-10 pt-20">
          <h1 className="text-[20px]">Technical support</h1>
          <p className="text-[#5D5F6D] w-[250px] pt-4">
            We aim to attain the greatest satisfaction for our clients and be
            one of the prominent names when it comes to world-class service
          </p>
          <h1 className="text-[#444CFC] pt-10">Testing Management</h1>
        </div>
        <div className="bg-white w-[405px] h-[335px] pl-10 pt-20">
          <h1 className="text-[20px]">Testing Management</h1>
          <p className="text-[#5D5F6D] w-[250px] pt-4">
            We aim to attain the greatest satisfaction for our clients and be
            one of the prominent names when it comes to world-class service
          </p>
          <h1 className="text-[#444CFC] pt-10">Read more</h1>
        </div>
        <div className="bg-white w-[405px] h-[335px] pl-10 pt-20">
          <h1 className="text-[20px]">Development</h1>
          <p className="text-[#5D5F6D] w-[250px] pt-4">
            We aim to attain the greatest satisfaction for our clients and be
            one of the prominent names when it comes to world-class service
          </p>
          <h1 className="text-[#444CFC] pt-10">Read more</h1>
        </div>
      </div>
    </div>
  );
};

export default Build;
