import { Link } from "react-router-dom";
import logo from "../assets/react.svg";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-orange-50 to-orange-100 px-4 relative">
      {/* Top-left Logo */}
      <div className="absolute top-4 left-4 flex items-center space-x-2">
        <img src={logo} alt="Logo" className="w-8 h-8" />
        <span className="text-orange-500 font-bold text-lg">TaskManager</span>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 border border-orange-200">
        <h1 className="text-3xl mb-12 font-bold text-orange-500 text-center">
          Welcome Back!
        </h1>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="mt-1 block w-full px-3 py-2 border border-orange-300 rounded-md bg-orange-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="mt-1 block w-full px-3 py-2 border border-orange-300 rounded-md bg-orange-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
            />
          </div>

          {/* Link as button */}
          <Link
            to="/mainlayout"
            className="w-full block text-center bg-gradient-to-r from-orange-500 to-red-500 hover:from-red-500 hover:to-orange-500 text-white font-semibold py-2 px-4 rounded-md shadow-md transition duration-300"
          >
            Log In →
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Login;
