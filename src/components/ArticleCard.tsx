import type { FC } from "react"
import type { Blog } from "../types"
import { FaBookmark, FaEdit, FaTrash } from "react-icons/fa"

interface articleCardProps{
    article:Blog,
    onDelete:()=>void,
    update:()=>void,
}

const ArticleCard:FC<articleCardProps> = ({article,onDelete,update}) => {
  return (
    <div className="flex p-4 bg-white mb-6 ml-[2rem] w-[40rem] shadow-lg rounded-lg border-2 border-gray-200
    hover:shadow-xl transition-shadow duration-300 ease-in-out">
        <img src={article.image} className="w-36 h-24 object-cover rounded-lg" />

        <div className="flex flex-1 ml-6 flex-col">
            <h3 className="text-lg font-semibold text-gray-700 ">{article.title}</h3>
            <p className="text-sm text-gray-500">{article.description}</p>

            <div className="flex items-center justify-between mt-6 mr-4 text-gray-600">
                <span className="text-xs">{article.time}</span>

                <div className="flex space-x-3">
                    <FaBookmark className="text-gray-500 hover:text-gray-700 transition-colors duration-300 cursor-pointer" />
                    <FaEdit onClick={update} className="text-blue-500 hover:text-blue-700 transition-colors duration-300 cursor-pointer" />
                    <FaTrash onClick={onDelete} className="text-red-600 hover:text-red-500 transition-colors duration-300 cursor-pointer" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default ArticleCard