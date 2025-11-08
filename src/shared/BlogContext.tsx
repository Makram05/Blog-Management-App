import { createContext, useContext, useState, type FC, type ReactNode } from "react";
import type { Blog } from "../types";


interface blogContextType{
    blogs:Blog[]
    addBlog:(blog:Blog)=>void;
    updateBlog:(blog:Blog)=>void;
    deleteBlog:(id:number)=>void;   
}



const BlogContext = createContext<blogContextType | undefined>(undefined);


export const BlogProvider:FC<{children:ReactNode}>  =({children})=>{
     
    const [blogs,setBlogs] = useState<Blog[]>([]);

    const addBlog=(blog:Blog)=>{
        setBlogs([...blogs,blog]);
    }
     
    const updateBlog=(updatedBlog:Blog)=>{
        setBlogs(blogs.map(blog=>blog.id===updatedBlog.id ? updatedBlog : blog));
    }

    const deleteBlog=(id:number)=>{
        setBlogs(blogs.filter(blog=>blog.id!==id));
    }   


    return(
        <BlogContext.Provider value={{blogs,addBlog,updateBlog,deleteBlog}}>
            {children}
        </BlogContext.Provider>
    );
}


export const useBlog=()=>{
    
        const context=useContext(BlogContext)

        if(!context){
            throw new Error("useBlog must be used within a BlogProvider");
        }
        return context;
}