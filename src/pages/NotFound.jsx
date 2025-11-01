import React from "react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white text-center p-6 animate-fadeIn">
      <div className="space-y-6">
        <h1 className="text-7xl font-extrabold tracking-widest text-red-500 drop-shadow-lg animate-bounce">
          404
        </h1>
        <h2 className="text-3xl font-semibold">Page Not Found</h2>
        <p className="text-gray-400 max-w-md mx-auto">
          Oops! The page you’re looking for doesn’t exist or has been moved.
        </p>

        <img
          src="https://static.vecteezy.com/system/resources/previews/004/639/366/non_2x/error-404-not-found-text-design-vector.jpg"
          alt="404 Not Found"
          className="mx-auto rounded-2xl shadow-2xl w-[350px] sm:w-[450px] mt-8"
        />

        <a
          href="/"
          className="inline-block mt-8 px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full transition-transform hover:scale-105 shadow-lg"
        >
          Go Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
