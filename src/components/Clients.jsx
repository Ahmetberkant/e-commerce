import React from "react";

const Clients = () => {
  const brands = [
    { id: 1, name: "hooli", src: "/images/brands/fa-brands-1.png" },
    { id: 2, name: "lyft", src: "/images/brands/fa-brands-2.png" },
    { id: 3, name: "leaf", src: "/images/brands/fa-brands-3.png" },
    { id: 4, name: "stripe", src: "/images/brands/fa-brands-4.png" },
    { id: 5, name: "aws", src: "/images/brands/fa-brands-5.png" },
    { id: 6, name: "reddit", src: "/images/brands/fa-brands-6.png" },
  ];

  return (
    <section className="w-full bg-[#FAFAFA] py-12 md:py-20">
      <div className="max-w-[1050px] mx-auto px-6 md:px-0">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-8">
          {brands.map((brand) => (
            <div key={brand.id} className="flex items-center justify-center">
              <img
                src={brand.src}
                alt={brand.name}
                className="max-h-[50px] w-auto object-contain  hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
