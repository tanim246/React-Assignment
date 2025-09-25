import { FaPlus } from "react-icons/fa";
import { useForm } from "react-hook-form";

const TaskForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const addTasks = (data) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-orange-600 mb-6 text-center flex items-center justify-center gap-2">
          <FaPlus /> Add New Task
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit(addTasks)} className="space-y-6">
          {/* Task Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Task Title
            </label>
            <input
              {...register("tasks", {
                required: "Title must be provided",
                pattern: /^(\S+\s+){2,}\S+$/,
              })}
              type="text"
              placeholder="Enter task title"
              className="w-full border mb-2 border-orange-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            {errors?.tasks && (
              <p className="text-red-500 text-sm">{errors?.tasks?.message}</p>
            )}
          </div>

          {/* Deadline & Priority */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Deadline
              </label>
              <input
                {...register("deadline", {
                  required: "Deadline must be provided",
                })}
                type="date"
                className="w-full border border-orange-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              {errors?.deadline && (
                <p className="text-red-500 text-sm">
                  {errors?.deadline?.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Priority
              </label>
              <select
                {...register("priority", {
                  required: "Priority must be selected",
                })}
                className="w-full border border-orange-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option>Select Priority</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              {errors?.priority && (
                <p className="text-red-500 text-sm">
                  {errors.priority.message}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-orange-500 cursor-pointer text-white px-8 py-3 rounded-lg shadow-md hover:bg-orange-600 transition"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
