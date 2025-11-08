const trends= [
  { title: "The Psychology of Money", author: "Morgan Housel" },
  { title: "Ikigai", author: "Héctor García" },
  { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" },
  { title: "Atomic Habits", author: "James Clear" }
];

const Trends = () => {
  return (
    <div className="bg-white border-2 border-gray-300 p-5 rounded-lg shadow mt-5">
        <h3 className="font-semibold text-lg mb-4">Today's Top Trends</h3>

        <ul className="space-y-4 ">
            {trends.map((trend, index) => (
                <li key={index} className="flex flex-col cursor-pointer">
                    <span className="font-medium text-md">{trend.title}</span>
                    <span className="text-sm text-gray-400">{trend.author}</span>
                </li>
            ))} 
            
        </ul>
    </div>
  )
}

export default Trends