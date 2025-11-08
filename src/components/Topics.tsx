const topics=["Technology", "Health", "Finance", "Travel", "Food", "Education"]


const Topics = () => {
  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg shadow mt-5 p-5 mb-5    ">
        <h3 className="font-semibold text-lg mb-4">Topics to Follow</h3>
        <div className="flex flex-wrap gap-3">
            {topics.map((topic, index) => (
                <span key={index} className="cursor-pointer bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm hover:bg-blue-200">{topic}</span>
            ))}
        </div>
            
    </div>
  )
}

export default Topics