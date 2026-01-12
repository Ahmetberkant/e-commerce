import React from "react";

const WorkWithUs = () => {
  return (
    <section className="flex flex-col lg:flex-row w-full min-h-[600px]">
      <div className="flex-1 bg-[#23A6F0] flex flex-col justify-center items-start px-8 md:px-20 lg:px-32 py-20 text-white gap-6">
        <h5 className="font-bold text-sm md:text-base uppercase tracking-wider">
          WORK WITH US
        </h5>
        <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-[400px]">
          Now Let's grow Yours
        </h2>
        <p className="text-sm md:text-base max-w-[440px] leading-relaxed opacity-90">
          The gradual accumulation of information about atomic and small-scale
          behavior during the first quarter of the 20th
        </p>

        <button className="mt-4 border border-white text-white px-10 py-4 rounded-md font-bold text-sm hover:bg-white hover:text-[#23A6F0] transition-all duration-300 uppercase">
          Button
        </button>
      </div>

      <div className="flex-1 overflow-hidden min-h-[400px] lg:min-h-full">
        <img
          src="/images/woman-contact.png"
          alt="Work With Us"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default WorkWithUs;
