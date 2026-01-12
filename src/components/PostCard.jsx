import React from "react";
import { Clock, MessageSquare, ChevronRight } from "lucide-react";

const PostCard = ({ post }) => {
  return (
    <div
      className="flex flex-col w-[348px] h-[606px] bg-white shadow-sm border border-[#EBEBEB] group overflow-hidden"
      style={{ opacity: 1, transform: "rotate(0deg)" }}
    >
      <div className="relative w-full h-[300px] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute top-5 left-5 bg-[#E74040] text-white px-3 py-1 rounded-sm text-sm font-bold shadow-md">
          {post.tag}
        </span>
      </div>

      <div className="p-6 flex flex-col justify-between flex-1">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4 text-xs font-medium">
            <span className="text-[#23A6F0]">Google</span>
            <span className="text-[#737373]">Trending</span>
            <span className="text-[#737373]">New</span>
          </div>

          <h4 className="text-[#252B42] text-xl font-normal leading-relaxed">
            {post.title}
          </h4>
          <p className="text-[#737373] text-sm leading-6">{post.desc}</p>
        </div>

        <div className="flex flex-col gap-4 mt-auto">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-1 text-[#737373] text-xs font-medium">
              <Clock size={16} className="text-[#23A6F0]" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1 text-[#737373] text-xs font-medium">
              <MessageSquare size={16} className="text-[#23856D]" />
              <span>{post.comments}</span>
            </div>
          </div>

          <button className="flex items-center gap-2 text-[#737373] font-bold text-sm hover:text-[#23A6F0] transition-colors w-fit">
            Learn More <ChevronRight size={18} className="text-[#23A6F0]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
