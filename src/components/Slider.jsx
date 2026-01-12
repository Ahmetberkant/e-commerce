import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Slider() {
  return (
    <section className="bg-[#23856D] flex flex-col lg:flex-row items-center justify-between px-10 lg:px-32 py-12 lg:py-0 min-h-[600px] lg:h-[700px] text-white relative overflow-hidden">
      <ChevronLeft
        className="absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 cursor-pointer z-20"
        size={48}
      />
      <ChevronRight
        className="absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 cursor-pointer z-20"
        size={48}
      />

      <div className="flex flex-col gap-8 items-center lg:items-start text-center lg:text-left z-10 lg:max-w-md pt-10 lg:pt-0 ml-20">
        <h5 className="font-bold tracking-widest text-base">SUMMER 2020</h5>
        <h1 className="text-4xl lg:text-6xl font-bold leading-tight uppercase">
          Vita Classic Product
        </h1>
        <p className="text-sm lg:text-lg font-normal max-w-[300px] lg:max-w-none">
          We know how large objects will act, We know how are objects will act,
          We know
        </p>
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <span className="text-2xl font-bold">$16.48</span>
          <button className="bg-[#2DC071] hover:bg-green-600 transition-all px-10 py-4 rounded-md font-bold uppercase tracking-wider text-sm">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="flex justify-center items-end h-full mt-10 lg:mt-0">
        <img
          src="/images/hero-man.png"
          alt="Vita Classic"
          className="h-[400px] lg:h-[650px] object-contain object-bottom"
        />
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-1">
        <div className="w-16 h-2 bg-white"></div>
        <div className="w-16 h-2 bg-white opacity-50"></div>
      </div>
    </section>
  );
}
