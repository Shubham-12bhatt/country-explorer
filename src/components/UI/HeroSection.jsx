import { FaLongArrowAltRight } from "react-icons/fa";

const HeroSection = () => {
  return (
     <main className="min-h-[calc(100vh-64px)] ">
      <div className="container mx-auto px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold text-white leading-tight">
               Explore the World, One Country at a Time.
              
            </h1>
            <p className="text-gray-500 text-lg max-w-md">
               Discover the history, culture, and beauty of every nation. Sort,
            search, and filter through countries to find the details you need.
            </p>
            <button
              className="bg-[#202020] hover:bg-[#131313] border text-white px-8 py-3 rounded-xl flex cursor-pointer
              font-semibold transition-colors duration-300"
            >
              Start Exploring
              <span className="flex mt-[4px] ml-2 items-center"><FaLongArrowAltRight  />
                </span>
            </button>
          </div>

          <div className="relative h-[400px]">
            <img
              src="/images/world.png"
              alt="World Map"
              className="w-full h-full object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </main>
  );
};

export default HeroSection;