import { FiHeart, FiClock, FiRefreshCcw } from "react-icons/fi";

const colorFilters = [
  { name: "Red Pastel", color: "bg-red-200" },
  { name: "Lime Green", color: "bg-green-300" },
  { name: "Navy Blue", color: "bg-blue-900" },
  { name: "Clean White", color: "bg-gray-200" },
  { name: "Blue Sky", color: "bg-blue-300" },
  { name: "Purple", color: "bg-purple-300" },
  { name: "Pink", color: "bg-pink-300" },
  { name: "Yellow", color: "bg-yellow-300" },
  { name: "Dark Grey", color: "bg-gray-500" },
];

const Explore = () => {
  return (
    <div className="w-full px-4 sm:px-6 pt-0 pb-6">


      {/* ------------------- Explore by Colors Section ------------------- */}
      <h2 className="text-2xl font-semibold">Explore by Colors</h2>

      <div className="flex flex-wrap gap-3 mt-4">
        {colorFilters.map((item, i) => (
          <button
            key={i}
            className="px-5 py-2 text-sm rounded-full flex items-center space-x-2 border bg-white"
          >
            <span className={`w-4 h-4 rounded-full ${item.color}`}></span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>

      {/* ------------------- Testimonial Card ------------------- */}
      <div className="mt-10 bg-gray-200 rounded-3xl p-10 flex flex-col md:flex-row items-center gap-8 relative">
        
        {/* Left Text */}
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-600">What people said</h3>

          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            Love the way they <br /> handle the order.
          </h1>

          <p className="text-gray-700 mt-4 max-w-md">
            Very professional and friendly service that made the whole process a breeze. 
            Our items were received in perfect condition, and the delivery was incredibly fast. 
            Definitely worth shopping from again — their service truly stands out.
          </p>

          <p className="mt-6 text-gray-800 font-semibold">Samantha William</p>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=60"
            alt="testimonial"
            className="rounded-3xl w-72 md:w-96"
          />
        </div>
      </div>

      {/* ------------------- Why You'll Love Us Section ------------------- */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold">Why you'll love to shop on our website</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
          
          {/* 1: Take Care with Love */}
          <div className="flex flex-col items-start">
            <div className="p-4 bg-black rounded-full">
              <FiHeart className="text-white text-xl" />
            </div>
            <h3 className="text-xl mt-4 font-semibold">Take care with love</h3>
            <p className="text-gray-600 mt-2">
              We pack all your items with premium quality materials and great care 
              to make sure your order arrives safe and sound.
            </p>
          </div>

          {/* 2: Friendly Customer Service */}
          <div className="flex flex-col items-start">
            <div className="p-4 bg-black rounded-full">
              <FiClock className="text-white text-xl" />
            </div>
            <h3 className="text-xl mt-4 font-semibold">Friendly Customer Service</h3>
            <p className="text-gray-600 mt-2">
              Always here to help — contact our support team anytime for fast assistance.
            </p>
          </div>

          {/* 3: Refund Process */}
          <div className="flex flex-col items-start">
            <div className="p-4 bg-black rounded-full">
              <FiRefreshCcw className="text-white text-xl" />
            </div>
            <h3 className="text-xl mt-4 font-semibold">Refund Process</h3>
            <p className="text-gray-600 mt-2">
              Not satisfied? No worries — we accept easy returns and quick refunds.
            </p>
          </div>

        </div>
      </div>

      {/* ------------------- From The Blog ------------------- */}
      <div className="mt-20">
        <h2 className="text-2xl font-semibold">From The Blog</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">

          {/* Blog Image */}
          <div className="rounded-3xl overflow-hidden border">
            <img
              src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=60"
              alt="blog"
              className="w-full h-72 object-cover"
            />
          </div>

          {/* Blog Content */}
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl font-semibold leading-snug">
              How to combine your daily outfit to look <br /> fresh and cool.
            </h3>

            <p className="text-gray-600 mt-4">
              Maybe you aren’t used to fancy wear either because you work from home, 
              lack outfit ideas or simply like comfortable fashion. Here we help you 
              find simple yet stylish ways to upgrade your daily outfits.
            </p>

            <button className="mt-6 px-6 py-3 border border-black rounded-full w-fit">
              Read More
            </button>
          </div>

        </div>
      </div>
        <hr className="mt-10 border-t border-gray-300 w-full" />
    </div>
  );
};

export default Explore;
