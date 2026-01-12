import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../data";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  Eye,
} from "lucide-react";

const ProductDetail = () => {
  const { productId } = useParams();

  const product = products.find((p) => p.id === Number(productId));

  if (!product) {
    return <div className="py-20 text-center text-2xl">Ürün bulunamadı!</div>;
  }

  return (
    <section className="bg-[#FAFAFA] pb-12 px-6 lg:px-0">
      <div className="max-w-[1050px] mx-auto flex flex-col md:flex-row gap-8 lg:gap-12">
        <div className="flex-1 flex flex-col gap-4">
          <div className="relative w-full h-[450px]">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white">
              <ChevronLeft size={48} strokeWidth={1} />
            </button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white">
              <ChevronRight size={48} strokeWidth={1} />
            </button>
          </div>

          <div className="flex gap-4">
            <div className="w-[100px] h-[75px] cursor-pointer">
              <img src={product.image} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-4 pt-4">
          <h3 className="text-[#252B42] text-xl font-normal">
            {product.title}
          </h3>

          <div className="flex items-center gap-2">
            <div className="flex gap-1 text-[#F3CD03]">
              <Star size={18} fill="#F3CD03" />
              <Star size={18} fill="#F3CD03" />
              <Star size={18} fill="#F3CD03" />
              <Star size={18} fill="#F3CD03" />
              <Star size={18} />
            </div>
            <span className="text-[#737373] font-bold text-sm">10 Reviews</span>
          </div>

          <div className="flex flex-col gap-1 mt-2">
            {/* DİNAMİK FİYAT */}
            <span className="text-2xl font-bold text-[#252B42]">
              {product.newPrice}
            </span>
            <div className="text-sm font-bold flex gap-2">
              <span className="text-[#737373]">Availability :</span>
              <span className="text-[#23A6F0]">In Stock</span>
            </div>
          </div>

          <p className="text-[#858585] text-sm leading-relaxed mt-4">
            Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
          </p>

          <hr className="border-[#BDBDBD] my-4" />

          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full bg-[#23A6F0] cursor-pointer"></div>
            <div className="w-8 h-8 rounded-full bg-[#2DC071] cursor-pointer"></div>
            <div className="w-8 h-8 rounded-full bg-[#E77C40] cursor-pointer"></div>
            <div className="w-8 h-8 rounded-full bg-[#252B42] cursor-pointer"></div>
          </div>

          <div className="flex items-center gap-3 mt-8">
            <button className="bg-[#23A6F0] text-white px-6 py-3 rounded-md font-bold text-sm hover:bg-[#1b88c7] transition-colors">
              Select Options
            </button>
            <div className="flex gap-2">
              <ActionIcon icon={<Heart size={20} />} />
              <ActionIcon icon={<ShoppingCart size={20} />} />
              <ActionIcon icon={<Eye size={20} />} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ActionIcon = ({ icon }) => (
  <button className="w-10 h-10 flex items-center justify-center bg-white border border-[#E8E8E8] rounded-full text-[#252B42] hover:bg-gray-50 transition-colors">
    {icon}
  </button>
);

export default ProductDetail;
