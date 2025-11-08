import { useEffect, useState, type FC } from "react";
import type { Blog } from "../types";
import { useBlog } from "../shared/BlogContext";

interface BlogProps {
  existingBlog: Blog | null;
  onClose: () => void;
}

const BlogForm: FC<BlogProps> = ({ existingBlog, onClose }) => {
  const { addBlog, updateBlog } = useBlog();

  const [title, setTitle] = useState(existingBlog?.title || "");
  const [description, setDescription] = useState(
    existingBlog?.description || ""
  );
  const [image, setImage] = useState(existingBlog?.image || "");
  const [time, setTime] = useState(existingBlog?.time || "");

  useEffect(() => {
    if (existingBlog) {
      setTitle(existingBlog.title);
      setDescription(existingBlog.description);
      setImage(existingBlog.image);
      setTime(existingBlog.time);
    }
  }, [existingBlog]);


  const handleSubmit=()=>{
    const blog:Blog={
        id:existingBlog? existingBlog.id:Date.now(),
        title,
        description,
        image,
        time
    }

    if(existingBlog){
        updateBlog(blog)
    }else{
        addBlog(blog)
    }
    return onClose();
  }

  return (
    <div className="mx-auto p-6 bg-white inset-0 rounded-lg w-[30rem]">
      <h3 className="font-semibold text-gray-800 text-xl mb-2 text-center">
        {existingBlog ? "edit blog" : "Add Blog"}
      </h3>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="px-4 py-2 block border border-gray-300 rounded-lg w-full shadow-sm
         focus:outline-none focus:ring-2 focus:ring-black mb-2"
        />

        <textarea
          placeholder="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="px-4 py-2 block border border-gray-300 rounded-lg w-full shadow-sm
         focus:outline-none focus:ring-2 focus:ring-black mb-2"
        />

        <input
          type="text"
          placeholder="image"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="px-4 py-2 block border border-gray-300 rounded-lg w-full shadow-sm
         focus:outline-none focus:ring-2 focus:ring-black mb-2"
        />

        <input
          type="date"
          placeholder="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="px-4 py-2 block border border-gray-300 rounded-lg w-full shadow-sm
         focus:outline-none focus:ring-2 focus:ring-black mb-2"
        />
      </div>

      <section className="flex justify-end mt-6 sp-x-4">

        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 cursor-pointer">
            {existingBlog?"Update":"Add"}
        </button>

        <button onClick={onClose} className="bg-gray-600 text-white px-4 py-2 rounded-lg ml-4 font-semibold hover:bg-gray-700 cursor-pointer">
            Cancel
        </button>
      </section>
    </div>
  );
};

export default BlogForm;
