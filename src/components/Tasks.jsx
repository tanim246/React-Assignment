import axios from "axios";
import { useEffect, useState } from "react";
import { FaLongArrowAltRight, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

const Tasks = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fatehTasks = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/todos"
        );
        // console.log(response?.data);
        setData(response?.data);
      } catch (error) {
        console.error(error);
      }
    };
    fatehTasks();
  }, []);
  console.log(data);

  return (
    <div className="bg-white">
      <div className="min-h-screen max-w-6xl mx-auto bg-gradient-to-br p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h2 className="text-4xl font-bold text-orange-600 mb-4 md:mb-0">
            Tasks
          </h2>
          <Link to="/mainlayout/taskform" className="bg-orange-500 text-white px-6 py-2 rounded-lg  hover:bg-orange-600 transition">
            + Add Task
          </Link>
        </div>

        {/* Tasks Grid */}
        <div className="">
          {/* Task Card 1 */}
          <div className="grid grid-cols sm:grid-cols-2   gap-6">
            {data.slice(0, 32).map((data) => (
              <div className="bg-white/90 w-full border border-orange-300 p-5 rounded-se-4xl shadow ">
                {/* Title */}
                <div className="flex justify-between">
                  <h3 className="text-xl font-semibold h-20  w-[70%] text-orange-600 mb-3">
                    {data?.title}
                  </h3>
                  <span className="bg-red-100 text-red-600 text-lg w-12 h-12 flex justify-center items-center rounded-full shadow-sm">
                    {data?.id}
                  </span>
                </div>

                {/* Details */}
                <p className="text-gray-700 flex flex-col mb-2">
                  <span className="flex gap-2 items-center">
                    <strong className="text-gray-900">Deadline:</strong>
                    2025-09-25
                  </span>
                  <span className="flex gap-2 items-center">
                    {" "}
                    <strong className="text-gray-900"> Priority:</strong>
                    High
                  </span>
                </p>

                {/* Buttons */}
                <div className="flex justify-end gap-3">
                  <Link to="/mainlayout/completed" className=" flex items-center  text-white justify-center gap-2 px-4 py-2 rounded-lg bg-green-600  hover:shadow-lg transition">
                    <span>Complete</span>
                    <FaLongArrowAltRight />
                  </Link>
                  <button className="flex items-center justify-between gap-2 bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 hover:shadow-lg transition">
                    <FaTrash />
                    <span>Delate</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
