import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../data";
import { ChevronRight } from "lucide-react";

const ProductDescription = () => {
  // 1. URL'deki ID'yi yakala
  const { productId } = useParams();

  // 2. ID'ye göre doğru ürünü bul
  const product = products.find((p) => p.id === Number(productId));

  // Ürün bulunamazsa boş dön veya hata göster
  if (!product) return null;

  return (
    <section className="w-full bg-white pb-12">
      <div className="flex justify-center items-center gap-6 md:gap-12 py-8 border-b border-[#ECECEC] mb-12">
        <button className="text-sm font-bold text-[#737373] hover:text-[#23A6F0]">
          Description
        </button>
        <button className="text-sm font-bold text-[#737373] hover:text-[#23A6F0]">
          Additional Information
        </button>
        <button className="text-sm font-bold text-[#737373] hover:text-[#23A6F0]">
          Reviews <span className="text-[#23856D]">(0)</span>
        </button>
      </div>

      <div className="max-w-[1050px] mx-auto px-6 lg:px-0 flex flex-col md:flex-row gap-8 lg:gap-[30px]">
        <div className="flex-1 rounded-md overflow-hidden shadow-sm h-[392px]">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 flex flex-col gap-8">
          <h3 className="text-2xl font-bold text-[#252B42]">
            {product.title} Details
          </h3>
          <div className="flex flex-col gap-6 text-sm text-[#737373] leading-relaxed">
            <p>{product.description || "Henüz bir açıklama eklenmedi."}</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold text-[#252B42] mb-2">Features</h3>
            {(product.details || [1, 2, 3]).map((detail, index) => (
              <div
                key={index}
                className="flex items-center gap-4 text-sm font-bold text-[#737373]"
              >
                <ChevronRight size={16} className="text-[#BDBDBD]" />
                <span>
                  {typeof detail === "string" ? detail : "Feature item text"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDescription;
