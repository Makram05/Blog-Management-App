import { IoMdAddCircle } from "react-icons/io";
import Navigation from "./components/Navigation";
import PeopleYouFollow from "./components/PeopleYouFollow";
import Topics from "./components/Topics";
import Trends from "./components/Trends";
import { BlogProvider } from "./shared/BlogContext";
import { useState } from "react";
import type { Blog } from "./types";
import Modal from "./components/Modal";
import BlogForm from "./components/BlogForm";
import ArticleList from "./components/ArticleList";

const App = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);

  const openModalForNewBlog = () => {
    setEditingBlog(null);
    setIsModalOpen(true);
  }

  const openModalForEdit=(blog:Blog)=>{
    setEditingBlog(blog);
    setIsModalOpen(true);
  }

  return (
    <div>
      <BlogProvider>
        <Navigation />

        <div className="flex  justify-center">

          <section className="mx-auto p-6">

            <div>
              <button onClick={openModalForNewBlog} className="flex justify-center items-center px-4 py-2 rounded ml-[7rem] bg-gray-700 *
              text-white mb-4">Add New Blog <IoMdAddCircle className="ml-[0.5rem]"/> </button>

            <ArticleList onEdit={openModalForEdit} />

            {isModalOpen && (
              <Modal onClose={() => setIsModalOpen(false)}>
                <BlogForm existingBlog={editingBlog} onClose={()=>setIsModalOpen(false)} />
                </Modal>
            )}
            </div>

          </section>


          <div className="w-[30%]">
            <PeopleYouFollow />
            <Trends />
            <Topics />
          </div>
        </div>

      </BlogProvider>
    </div>
  );
};

export default App;
