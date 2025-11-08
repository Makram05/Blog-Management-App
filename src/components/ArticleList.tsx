import type { FC } from "react";
import type { Blog } from "../types"
import { useBlog } from "../shared/BlogContext";
import ArticleCard from "./ArticleCard";


interface ArticleListProps{
    onEdit:(blog:Blog)=>void;
}

const ArticleList:FC<ArticleListProps> = ({onEdit}) => {

    const { blogs, deleteBlog }=useBlog();

  return (
    <div className="ml-[5rem]">
        {blogs.map((blog)=>(
            <ArticleCard key={blog.id} article={blog} onDelete={()=>deleteBlog(blog.id)}  update={()=>onEdit(blog)} /> 
            
        ))}
    </div>
  )
}

export default ArticleList