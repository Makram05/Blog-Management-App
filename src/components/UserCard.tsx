import { FaCircleUser } from "react-icons/fa6";

const UserCard = ({ index, person }: any) => {
  return (
    <div className="flex items-center justify-between ">
     
        <div className=" flex items-center">
          <FaCircleUser className="text-3xl mr-2 text-gray-500" />
          <span className="ml-4 font-medium">{person.name}</span>
      </div>

      <div className="flex items-center">
            <button className={`cursor-pointer  font-semibold text-sm text-white rounded-2xl px-4 py-2 ${person.following?'bg-gray-500':'bg-blue-600'}`} >{person.following?"Following":"Follow"}</button>

      </div>

    </div>
  );
};

export default UserCard;
