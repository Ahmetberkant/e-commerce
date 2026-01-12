import React from "react";

const ContactCTA = () => {
  return (
    <section className="bg-white py-20 md:py-32 flex flex-col items-center text-center px-6">
      <div className="mb-8">
        <img
          src="/images/Arrow.png"
          alt="Blue Curved Arrow"
          className="mx-auto w-16 h-auto md:w-20"
        />
      </div>

      <h5 className="text-[#252B42] font-bold text-sm md:text-base uppercase tracking-widest mb-6">
        WE Can't WAIT TO MEET YOU
      </h5>

      <h2 className="text-[#252B42] font-bold text-5xl md:text-7xl leading-tight mb-8">
        Let’s Talk
      </h2>

      <button className="bg-[#23A6F0] text-white px-10 py-4 rounded-md font-bold text-sm hover:bg-[#1b88c7] transition-all shadow-md active:scale-95">
        Try it free now
      </button>
    </section>
  );
};

export default ContactCTA;
