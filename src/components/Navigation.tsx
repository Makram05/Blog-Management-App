import { FaSearch, FaUser } from "react-icons/fa"
import { FaCircleUser } from "react-icons/fa6"

const Navigation = () => {
  return (
    <nav className="flex justify-between items-center border-2 border-gray-200 p-4">
        <div className="flex items-center border-2 rounded-full px-4 py-2 max-w-md ml-[5rem] ">
            <FaSearch  />

            <input type="text" placeholder="search..." className="bg-transparent outline-none w-full pl-2" />
        </div>

        <div className="mr-[5rem] flex items-center cursor-pointer">
            <FaCircleUser className="text-4xl mr-2  opacity-70"  /> 
        </div>
    </nav>
  )
}

export default Navigation