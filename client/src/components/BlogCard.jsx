import React from "react";
import { useNavigate } from "react-router";

const BlogCard = ({ blog }) => {
  const { title, description, category, image, _id } = blog;
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/blog/${_id}`)}
      className="w-full rounded-lg overflow-hidden shadow hover:scale-x-102 hover:shadow-[#5044E5]/25 duration-300 cursor-pointer"
    >
      <img src={image} className="aspect-video" />
      <span className="ml-5 mt-4 px-3 py-1 inline-block bg-[#5044E5] bg-[#5044E5]/20 rounded-full text-[#5044E5] text-xs">
        {category}
      </span>
      <div className="p-5">
        <h5 className="mb-2 font-medium text-gray-900">{title}</h5>
        <p
          className="mb-5 text-xs text-gray-600"
          dangerouslySetInnerHTML={{ __html: description.slice(0, 80) }}
        ></p>
      </div>
    </div>
  );
};

export default BlogCard;
