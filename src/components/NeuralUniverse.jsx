import React from "react";

const NeuralUniverse = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-8 px-10 lg:px-10 pt-0 pb-20 bg-white overflow-hidden">
      <div className="w-full lg:w-[60%] flex justify-center items-start">
        <img
          src="/images/container-fluid.png"
          alt="Neural Universe Couple"
          className="w-full h-auto object-contain max-h-[700px] block"
        />
      </div>

      <div className="w-full lg:w-[40%] flex flex-col items-center lg:items-start text-center lg:text-left gap-6 lg:pb-20">
        <h5 className="text-[#BDBDBD] font-bold tracking-widest uppercase text-sm lg:text-base">
          Summer 2020
        </h5>

        <h2 className="text-[#252B42] text-4xl lg:text-5xl font-bold leading-tight">
          Part of the Neural Universe
        </h2>

        <p className="text-[#737373] text-lg lg:text-xl font-normal max-w-[350px]">
          We know how large objects will act, but things on a small scale.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button className="bg-[#2DC071] hover:bg-green-600 text-white font-bold px-10 py-4 rounded-md transition-colors uppercase tracking-wider text-sm">
            Buy Now
          </button>

          <button className="border-2 border-[#2DC071] text-[#2DC071] hover:bg-[#2DC071] hover:text-white font-bold px-10 py-4 rounded-md transition-all uppercase tracking-wider text-sm">
            Read More
          </button>
        </div>
      </div>
    </section>
  );
};

export default NeuralUniverse;
