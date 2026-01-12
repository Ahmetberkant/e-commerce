import React, { useState, useEffect } from "react";
import PostCard from "../components/PostCard";
import { posts as localPosts } from "../data";

const FeaturedPosts = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setBlogPosts(localPosts);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const SkeletonPost = () => (
    <div className="w-[348px] h-[606px] bg-gray-100 animate-pulse rounded-sm" />
  );

  return (
    <section className="flex flex-col items-center py-20 w-full max-w-[1050px] mx-auto px-6 lg:px-0">
      <div className="flex flex-col items-center text-center gap-4 mb-20">
        <h6 className="text-[#23A6F0] font-bold text-sm uppercase">
          Practice Advice
        </h6>
        <h2 className="text-[#252B42] text-4xl font-bold tracking-tight">
          Featured Posts
        </h2>
        <p className="text-[#737373] text-sm max-w-[470px]">
          Problems trying to resolve the conflict between the two major realms
          of Classical physics: Newtonian mechanics
        </p>
      </div>

      <div className="flex flex-wrap lg:flex-nowrap justify-center lg:justify-between gap-y-10 w-full">
        {loading ? (
          <>
            <SkeletonPost />
            <SkeletonPost />
            <SkeletonPost />
          </>
        ) : (
          blogPosts
            .slice(0, 3)
            .map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </section>
  );
};

export default FeaturedPosts;
