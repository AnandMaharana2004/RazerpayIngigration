function CoursesList({ courses, loading, onBuy }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
      {loading
        ? Array(3).fill(0).map((_, idx) => (
            <div
              key={idx}
              className="bg-gray-900 p-5 rounded-2xl shadow-lg border border-gray-700 animate-pulse"
            >
              <div className="w-full h-40 bg-gray-700 rounded mb-4"></div>
              <div className="h-5 bg-gray-700 rounded w-3/4 mb-3"></div>
              <div className="h-4 bg-gray-700 rounded w-1/2 mb-4"></div>
              <div className="h-10 bg-gray-700 rounded"></div>
            </div>
          ))
        : courses?.map((course) => (
            <div
              key={course.id}
              className="bg-gray-900 text-white p-5 rounded-2xl shadow-lg hover:shadow-xl transition border border-gray-700"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-40 object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-orange-400 mb-2">
                {course.title}
              </h3>
              <p className="text-gray-300 mb-3">Price: ₹{course.price}</p>
              <button
                onClick={() => onBuy(course)}
                className="w-full bg-orange-500 text-black font-semibold py-2 px-4 rounded-lg hover:bg-orange-600 transition"
              >
                Buy
              </button>
            </div>
          ))}
    </div>
  );
}

export default CoursesList;
