import React from "react";

const TeamGallery = () => {
  return (
    <section className="w-full px-2 md:px-4 lg:px-0">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row gap-2 h-auto md:h-[530px]">
        <div className="w-full md:w-1/2 h-[450px] md:h-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=600&h=800&auto=format&fit=crop"
            alt="Main Featured"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
          />
        </div>

        <div className="w-full md:w-1/2 grid grid-cols-2 grid-rows-2 gap-2 h-[450px] md:h-full">
          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1529139513065-07b2ee4240c3?q=80&w=400&h=400&auto=format&fit=crop"
              alt="Gallery Item 1"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
            />
          </div>

          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1539106609512-725e3652e361?q=80&w=400&h=400&auto=format&fit=crop"
              alt="Gallery Item 2"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
            />
          </div>

          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=400&h=400&auto=format&fit=crop"
              alt="Gallery Item 3"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
            />
          </div>

          <div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=400&h=400&auto=format&fit=crop"
              alt="Gallery Item 4"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamGallery;
