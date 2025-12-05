import React from "react";

const Hero = () => {
  return (
    <div className="w-full px-6 py-10 pt-[70px] md:pt-[140px] grid gap-6">


      {/* ---- TOP SECTION ---- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* LEFT BIG IMAGE WITH TEXT */}
        <div className="relative col-span-2">
          <img
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=60"
            alt="Summer Outfit"
            className="rounded-3xl w-full h-[500px] object-cover"
          />

          {/* TEXT OVERLAY */}
          <div className="absolute top-10 left-10 text-white">
            <h1 className="text-5xl font-bold leading-tight">
              Color of <br /> Summer <br /> Outfit
            </h1>
            <p className="mt-3 text-lg">
              100+ Collections for your outfit <br /> inspirations in this summer
            </p>

            <button className="mt-5 px-6 py-2 bg-white text-black rounded-full font-medium">
              VIEW COLLECTIONS
            </button>
          </div>
        </div>

        {/* RIGHT SIDE IMAGES */}
<div className="grid gap-6">

  {/* Outdoor Active */}
  <div className="relative">
    <img
      src="https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&w=600&q=60"
      alt="Outdoor Active"
      className="rounded-3xl w-full h-[240px] object-cover"
    />
    <p className="absolute top-5 left-5 text-white font-semibold text-xl drop-shadow-lg">
      Outdoor <br /> Active
    </p>
  </div>

  {/* Casual Comfort */}
  <div className="relative">
    <img
      src="https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=60"
      alt="Casual Comfort"
      className="rounded-3xl w-full h-[240px] object-cover"
    />
    <p className="absolute top-5 left-5 text-white font-semibold text-xl drop-shadow-lg">
      Casual <br /> Comfort
    </p>
  </div>

</div>

      </div>

      {/* ---- BOTTOM SECTION ---- */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

        {/* CASUAL INSPIRATIONS TEXT */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl font-bold">Casual Inspirations</h2>
          <p className="mt-3 text-gray-600">
            Our favorite combinations for casual outfit that can inspire
            you to apply on your daily activity.
          </p>

          <button className="mt-6 px-6 py-2 border border-black rounded-full w-fit">
            BROWSE INSPIRATIONS
          </button>
        </div>

        {/* IMAGE — SAY IT WITH SHIRT */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=60"
            alt="Say it with Shirt"
            className="rounded-3xl w-full h-[260px] object-cover"
          />
          <p className="absolute bottom-5 left-5 text-white text-lg font-medium">
            Say it <br /> with Shirt
          </p>
        </div>

        {/* FUNKY NEVER GET OLD */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=60"
            alt="Funky Never get old"
            className="rounded-3xl w-full h-[260px] object-cover"
          />
          <p className="absolute bottom-5 left-5 text-white text-lg font-medium">
            Funky never <br /> get old
          </p>
        </div>
      </div>
            <hr className="mt-10 border-t border-gray-300 w-full" />
    </div>
  );
};

export default Hero;
