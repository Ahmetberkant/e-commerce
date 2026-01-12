import { ChevronLeft, ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      className="relative min-h-[700px] flex items-center px-10 lg:px-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero-model.jpg')",
      }}
    >
      <ChevronLeft
        className="absolute left-4 text-white cursor-pointer z-10"
        size={48}
      />
      <ChevronRight
        className="absolute right-4 text-white cursor-pointer z-10"
        size={48}
      />

      <div className="relative z-10 container mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
        <div className="text-white space-y-8">
          <h5 className="font-bold tracking-widest">SUMMER 2020</h5>
          <h1 className="text-6xl lg:text-8xl font-bold">NEW COLLECTION</h1>
          <p className="text-xl max-w-md">
            We know how large objects will act, but things on a small scale.
          </p>
          <button className="bg-[#2DC071] hover:bg-green-600 transition-colors px-10 py-4 rounded-md font-bold text-2xl">
            SHOP NOW
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        <div className="w-16 h-2 bg-white opacity-100"></div>
        <div className="w-16 h-2 bg-white opacity-50"></div>
      </div>
    </section>
  );
};

export default Hero;
