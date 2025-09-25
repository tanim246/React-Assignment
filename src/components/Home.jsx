import { Link } from "react-router";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center  p-4">
      
      {/* Welcome Message */}
      <h1 className="text-4xl md:text-5xl font-bold text-orange-600 mb-4 text-center">
        Welcome to Student Task Manager
      </h1>
      <p className="text-lg md:text-xl text-orange-800 mb-6 text-center max-w-xl">
        Organize your tasks, track completed work, and stay on top of your priorities.
        Add new tasks, mark them as complete, and never miss a deadline again!
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/mainlayout/tasks" className="bg-orange-500 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-orange-600 transition">
          View Tasks
        </Link>
        <Link to="/mainlayout/taskform" className="bg-white text-orange-500 px-6 py-3 rounded-lg shadow hover:bg-orange-100 transition">
          Add New Task
        </Link>
      </div>

      {/* Optional Image / Illustration */}
      <div className="mt-10">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2910/2910763.png"
          alt="Task Illustration"
          className="w-64 md:w-96"
        />
      </div>
    </div>
  );
};

export default Home;
