export default function Hero() {
  return (
    <section 
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center"
      style={{
        backgroundImage: "url('/ictp.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-6">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-red-500"
          >
            <path
              d="M12 2L2 7L12 12L22 7L12 2Z"
              fill="currentColor"
              stroke="white"
              strokeWidth="1"
            />
            <path
              d="M2 17L12 22L22 17M2 12L12 17L22 12"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h1 className="text-5xl md:text-7xl text-blue-500 font-bold">
          <span className="text-white">Innovate </span>
        <span className="text-blue-500 animate-pulse">
          Build Launch with{" "}
        </span>
        <span className="text-white">GetOn Tec</span>
                    
          </h1>
        </div>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          We create smart digital solutions, AI-powered systems, and modern web applications that transform your business.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white-500 font-semibold rounded transition-colors">
            Get Started
          </button>
          <button className="px-8 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white-500 font-semibold rounded transition-colors">
            View Our Work
          </button>
        </div>
      </div>
    </section>
  );
}
