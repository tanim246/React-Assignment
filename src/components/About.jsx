const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-6">
      <div className="max-w-4xl bg-white shadow rounded-2xl p-8">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-orange-600 mb-6 text-center">
          About TaskManager
        </h1>

        {/* Intro */}
        <p className="text-lg text-gray-700 leading-relaxed mb-6 text-center">
          <span className="font-semibold text-orange-500">TaskManager</span> is a
          simple and effective student task management system. It helps you stay
          organized, track your tasks, and never miss a deadline again. With an
          easy-to-use interface, you can focus more on your work and less on
          remembering what to do next.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
          <div className="p-6 bg-orange-50 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-orange-600 mb-2">
              Organize Tasks
            </h3>
            <p className="text-gray-600">
              Create and manage your daily, weekly, and long-term tasks in one
              place.
            </p>
          </div>
          <div className="p-6 bg-orange-50 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-orange-600 mb-2">
              Track Progress
            </h3>
            <p className="text-gray-600">
              Mark tasks as completed and see your progress at a glance.
            </p>
          </div>
          <div className="p-6 bg-orange-50 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-orange-600 mb-2">
               Set Deadlines
            </h3>
            <p className="text-gray-600">
              Stay on top of your priorities with clear deadlines and schedules.
            </p>
          </div>
          <div className="p-6 bg-orange-50 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-orange-600 mb-2">
               Improve Productivity
            </h3>
            <p className="text-gray-600">
              Manage your time effectively and increase your productivity.
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-center text-gray-500 text-sm mt-10">
          © 2025 TaskManager. Designed for students and professionals to stay
          productive.
        </p>
      </div>
    </div>
  );
};

export default About;
