import { FaTrash } from "react-icons/fa";

const Completed = () => {
  return (
    <div className="bg-white">
      <div className="min-h-screen max-w-6xl mx-auto bg-gradient-to-br p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h2 className="text-4xl font-bold text-green-600 mb-4 md:mb-0">
            Completed Tasks
          </h2>
        </div>

        {/* Tasks Grid */}
        <div className="grid grid-cols sm:grid-cols-2 gap-6">
          {/* Task Card 1 */}
          <div className="bg-white/90 w-full border border-green-300 p-5 rounded-se-4xl shadow">
            <div className="flex justify-between">
              <h3 className="text-xl font-semibold h-20 w-[70%] text-green-600 mb-3 line-through">
                Complete React Project
              </h3>
              <span className="bg-green-100 text-green-600 text-lg w-12 h-12 flex justify-center items-center rounded-full shadow-sm">
                01
              </span>
            </div>
            <p className="text-gray-700 flex flex-col mb-2">
              <span className="flex gap-2 items-center">
                <strong className="text-gray-900">Finished:</strong>
                2025-09-24
              </span>
              <span className="flex gap-2 items-center">
                <strong className="text-gray-900">Status:</strong>
                <span className="text-green-600 font-semibold">Completed</span>
              </span>
            </p>
            <div className="flex justify-end gap-3">
              
              <button className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 hover:shadow-lg transition">
                <FaTrash />
                <span>Delete</span>
              </button>
            </div>
          </div>

          {/* Task Card 2 */}
          <div className="bg-white/90 w-full border border-green-300 p-5 rounded-se-4xl shadow">
            <div className="flex justify-between">
              <h3 className="text-xl font-semibold h-20 w-[70%] text-green-600 mb-3 line-through">
                Write Documentation
              </h3>
              <span className="bg-green-100 text-green-600 text-lg w-12 h-12 flex justify-center items-center rounded-full shadow-sm">
                02
              </span>
            </div>
            <p className="text-gray-700 flex flex-col mb-2">
              <span className="flex gap-2 items-center">
                <strong className="text-gray-900">Finished:</strong>
                2025-09-20
              </span>
              <span className="flex gap-2 items-center">
                <strong className="text-gray-900">Status:</strong>
                <span className="text-green-600 font-semibold">Completed</span>
              </span>
            </p>
            <div className="flex justify-end gap-3">
              <button className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 hover:shadow-lg transition">
                <FaTrash />
                <span>Delete</span>
              </button>
            </div>
          </div>

          {/* Task Card 3 */}
          <div className="bg-white/90 w-full border border-green-300 p-5 rounded-se-4xl shadow">
            <div className="flex justify-between">
              <h3 className="text-xl font-semibold h-20 w-[70%] text-green-600 mb-3 line-through">
                Fix UI Bugs
              </h3>
              <span className="bg-green-100 text-green-600 text-lg w-12 h-12 flex justify-center items-center rounded-full shadow-sm">
                03
              </span>
            </div>
            <p className="text-gray-700 flex flex-col mb-2">
              <span className="flex gap-2 items-center">
                <strong className="text-gray-900">Finished:</strong>
                2025-09-18
              </span>
              <span className="flex gap-2 items-center">
                <strong className="text-gray-900">Status:</strong>
                <span className="text-green-600 font-semibold">Completed</span>
              </span>
            </p>
            <div className="flex justify-end gap-3">
              <button className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 hover:shadow-lg transition">
                <FaTrash />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Completed;
