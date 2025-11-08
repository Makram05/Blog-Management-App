import UserCard from "./UserCard";

const peoples = [
  {
    name: "John Doe",
    following: true,
  },
  {
    name: "Alex",
    following: false,
  },
  {
    name: "Smith",
    following: true,
  },
  {
    name: "David",
    following: false,
  },
];

const PeopleYouFollow = () => {
  return (
    <div className=" p-4 bg-white  rounded-lg shadow shadow-gray-400 mt-5">
      <h2 className="font-semibold text-lg mb-4 text-center">People You Follow</h2>
      <div className="space-y-4">
        {peoples.map((person, index) => (
          <UserCard key={index} person={person} />
        ))}
      </div>
    </div>
  );
};

export default PeopleYouFollow;
