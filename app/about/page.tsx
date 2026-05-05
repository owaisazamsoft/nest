import Image from "next/image";



  
export default function about() {


  return (

       <section className="py-28">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="bg-[#efe6d3] rounded-[40px] h-[500px] shadow-xl" />

            <div className="absolute bottom-8 right-8 bg-white rounded-3xl p-6 shadow-xl max-w-xs">
              <p className="text-4xl font-black text-[#c8a96b]">10+</p>
              <p className="mt-2 text-gray-600">
                Years creating unforgettable travel experiences.
              </p>
            </div>
          </div>

          <div>
            <p className="text-[#c8a96b] font-semibold uppercase tracking-[4px]">
              About Us
            </p>

            <h3 className="mt-4 text-5xl font-black leading-tight">
              We Bring The World
              <span className="block text-[#c8a96b]">Closer To You</span>
            </h3>

            <p className="mt-8 text-gray-600 leading-8 text-lg">
              At our Travel & Tour Marketplace, we turn distant dreams into nearby realities by bringing the world closer to you. Each destination opens a new door, filled with stories, cultures, and unforgettable moments.
            </p>

            <p className="mt-6 text-gray-600 leading-8 text-lg">
              We believe every journey should be more than a vacation. It should be a meaningful experience.
            </p>

            <button className="mt-10 bg-[#c8a96b] text-white px-7 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-all duration-300">
              Take A Tour
            </button>
          </div>
        </div>
      </section>

  

  );
}
