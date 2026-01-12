import React from "react";

const CategoryPick = () => {
  return (
    <section className="flex flex-col w-full bg-[#FAFAFA] py-10 lg:py-20 px-10">
      <div className="flex flex-col items-center text-center mb-12">
        <h2 className="text-2xl font-bold text-[#252B42] mb-2 uppercase">
          Editor's Pick
        </h2>
        <p className="text-[#737373] text-sm font-medium">
          Problems trying to resolve the conflict between
        </p>
      </div>

      <div className="flex flex-col lg:flex-row justify-center gap-8 max-w-[1050px] mx-auto w-full">
        <div className="relative flex w-full lg:w-[510px] h-[500px]">
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=510&h=500"
            alt="Men"
            className="w-full h-full object-cover"
          />
          <button className="absolute bottom-6 left-6 bg-white text-[#252B42] font-bold px-12 py-3 shadow-md hover:bg-gray-100 transition-all">
            MEN
          </button>
        </div>

        <div className="relative flex w-full lg:w-[240px] h-[500px]">
          <img
            src="https://images.unsplash.com/photo-1554412933-514a83d2f3c8?auto=format&fit=crop&q=80&w=240&h=500"
            alt="Women"
            className="w-full h-full object-cover"
          />
          <button className="absolute bottom-6 left-6 bg-white text-[#252B42] font-bold px-8 py-3 shadow-md hover:bg-gray-100 transition-all">
            WOMEN
          </button>
        </div>

        <div className="flex flex-col gap-4 w-full lg:w-[240px]">
          {/* AKSESUARLAR */}
          <div className="relative flex w-full h-[242px]">
            <img
              src="https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?auto=format&fit=crop&q=80&w=240&h=242"
              alt="Accessories"
              className="w-full h-full object-cover"
            />
            <button className="absolute bottom-6 left-6 bg-white text-[#252B42] font-bold px-4 py-3 shadow-md hover:bg-gray-100 transition-all text-sm">
              ACCESSORIES
            </button>
          </div>

          {/* ÇOCUKLAR */}
          <div className="relative flex w-full h-[242px]">
            <img
              src="https://images.unsplash.com/photo-1519234110450-1aa96367c060?auto=format&fit=crop&q=80&w=240&h=242"
              alt="Kids"
              className="w-full h-full object-cover"
            />
            <button className="absolute bottom-6 left-6 bg-white text-[#252B42] font-bold px-10 py-3 shadow-md hover:bg-gray-100 transition-all">
              KIDS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryPick;
