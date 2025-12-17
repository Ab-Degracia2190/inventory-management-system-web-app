import { Link } from "react-router-dom";
import { Home, AlertTriangle, Search, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200 dark:bg-blue-800 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-200 dark:bg-purple-800 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-pink-200 to-yellow-200 dark:from-pink-800 dark:to-yellow-800 rounded-full opacity-10 animate-spin-slow"></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-lg w-full text-center">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl p-10 shadow-2xl border border-white/30 dark:border-gray-700/50 transform hover:scale-105 transition-transform duration-300">
            <div className="mb-8">
              <div className="relative mb-6">
                <AlertTriangle className="w-32 h-32 mx-auto text-red-400 dark:text-red-500 animate-bounce" />
                <div className="absolute inset-0 w-32 h-32 mx-auto border-4 border-red-200 dark:border-red-700 rounded-full animate-ping"></div>
              </div>
              <h1 className="text-8xl font-extrabold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent mb-4 animate-pulse">
                404
              </h1>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Oops! Page Not Found
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
                The page you're looking for seems to have taken a detour. Don't worry, let's get you back on track!
              </p>
            </div>

            <div className="space-y-4">
              <Link
                to="/"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Home className="w-5 h-5" />
                Back to Home
              </Link>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => window.history.back()}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Go Back
                </button>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-100 dark:bg-green-800 text-green-700 dark:text-green-300 font-medium rounded-lg hover:bg-green-200 dark:hover:bg-green-700 transition-colors"
                >
                  <Search className="w-4 h-4" />
                  Search Again
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;