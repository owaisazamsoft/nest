import Image from "next/image";
import Link from "next/link";

  const destinations = [
    { name: 'Belgium', listings: '25 Listings' },
    { name: 'Island', listings: '15 Listings' },
    { name: 'Thailand', listings: '22 Listings' },
    { name: 'Maldives', listings: '12 Listings' },
    { name: 'Hawaiiiii', listings: '25 Listings' },
  ];

  const tours = [
    {
      title: 'Short Trek Around Pokhara',
      price: '$250.00',
    },
    {
      title: 'Island Peak Climbing',
      price: '$569.00',
    },
    {
      title: 'Lantang Vallery Trekking',
      price: '$580.00',
    },
  ];

  
export default function Home() {


  return (

     
      <div>
          <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-r from-[#f8f6f1] to-[#efe6d3]" />

        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-8 animate-[fadeIn_1s_ease-in-out]">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-medium text-[#c8a96b]">
              Explore The World
            </div>

            <div>
              <h2 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
                Turning Your
                <span className="block text-[#c8a96b]">Travel Dreams</span>
                Into Real Adventures
              </h2>

              <p className="mt-6 text-lg text-gray-600 leading-8 max-w-xl">
                Your dream destinations are just a booking away. Let us turn your imagination into unforgettable journeys.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="bg-[#c8a96b] text-white px-7 py-4 rounded-full font-semibold shadow-xl hover:scale-105 transition-all duration-300">
                Request A Quote
              </button>

              <button className="border border-gray-300 bg-white px-7 py-4 rounded-full font-semibold hover:border-[#c8a96b] hover:text-[#c8a96b] transition-all duration-300">
                Our Services
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-[32px] p-6 shadow-2xl border border-[#e9dfcc] animate-[float_4s_ease-in-out_infinite]">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#f8f6f1] rounded-3xl h-48" />
                <div className="bg-[#efe6d3] rounded-3xl h-48 mt-10" />
                <div className="bg-[#efe6d3] rounded-3xl h-48 -mt-8" />
                <div className="bg-[#f8f6f1] rounded-3xl h-48" />
              </div>
            </div>

            <div className="absolute -bottom-10 -left-6 bg-white rounded-3xl shadow-xl p-5 border border-gray-100 w-full max-w-md">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="text-gray-500">Destination</label>
                  <div className="mt-2 font-semibold">Maldives</div>
                </div>

                <div>
                  <label className="text-gray-500">Guests</label>
                  <div className="mt-2 font-semibold">2 Guests</div>
                </div>

                <div>
                  <label className="text-gray-500">Check In</label>
                  <div className="mt-2 font-semibold">14/07/2025</div>
                </div>

                <div>
                  <label className="text-gray-500">Check Out</label>
                  <div className="mt-2 font-semibold">20/07/2025</div>
                </div>
              </div>

              <button className="mt-5 w-full bg-[#c8a96b] text-white py-3 rounded-2xl font-semibold hover:bg-[#b69555] transition-all duration-300">
                Search Tour
              </button>
            </div>
          </div>
        </div>
      </section>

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

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <p className="text-[#c8a96b] font-semibold uppercase tracking-[4px]">
                Top Destinations
              </p>

              <h3 className="mt-4 text-5xl font-black leading-tight max-w-2xl">
                Travel To The Places Everyone Talks About
              </h3>
            </div>

            <button className="border border-[#c8a96b] text-[#c8a96b] px-6 py-3 rounded-full font-semibold hover:bg-[#c8a96b] hover:text-white transition-all duration-300 w-fit">
              See All
            </button>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {destinations.map((item, index) => (
              <div
                key={index}
                className="group bg-[#f8f6f1] rounded-[30px] overflow-hidden shadow-md hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-64 bg-[#efe6d3]" />

                <div className="p-6">
                  <h4 className="text-2xl font-bold">{item.name}</h4>
                  <p className="mt-2 text-gray-500">{item.listings}</p>

                  <button className="mt-5 text-[#c8a96b] font-semibold group-hover:translate-x-2 transition-all duration-300">
                    View →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c8a96b] font-semibold uppercase tracking-[4px]">
              Let’s Go Together
            </p>

            <h3 className="mt-4 text-5xl font-black leading-tight">
              Plan Your Trip With Us
            </h3>

            <p className="mt-8 text-lg text-gray-600 leading-8">
              There are many variations of passages available but the majority have suffered alteration in some form.
            </p>

            <div className="mt-10 space-y-8">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#efe6d3] flex items-center justify-center text-2xl">
                    ✈
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold">Exclusive Trip</h4>
                    <p className="mt-2 text-gray-600 leading-7">
                      There are many variations of passages available but the majority.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-10 bg-[#c8a96b] text-white px-7 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-all duration-300">
              Learn More
            </button>
          </div>

          <div className="relative">
            <div className="bg-[#efe6d3] rounded-[40px] h-[550px] shadow-xl" />

            <div className="absolute bottom-8 left-8 right-8 bg-white rounded-3xl p-6 shadow-xl flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Maldives, Male Atoll</p>
                <h4 className="mt-2 text-2xl font-bold max-w-sm">
                  Find Your Paradise in the Heart of the Maldives
                </h4>
              </div>

              <button className="w-16 h-16 rounded-full bg-[#c8a96b] text-white text-xl shadow-lg hover:scale-105 transition-all duration-300">
                ▶
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <p className="text-[#c8a96b] font-semibold uppercase tracking-[4px]">
                From Maps To Memories
              </p>

              <h3 className="mt-4 text-5xl font-black leading-tight max-w-3xl">
                Select Your Dream Country & Let The Adventure Begin
              </h3>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            {['Maldives', 'Nepal', 'Bhutan'].map((country, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  index === 0
                    ? 'bg-[#c8a96b] text-white'
                    : 'bg-[#f8f6f1] hover:bg-[#efe6d3]'
                }`}
              >
                {country}
              </button>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((tour, index) => (
              <div
                key={index}
                className="rounded-[32px] overflow-hidden bg-[#f8f6f1] shadow-md hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-72 bg-[#efe6d3]" />

                <div className="p-7">
                  <h4 className="text-2xl font-bold leading-snug">
                    {tour.title}
                  </h4>

                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-2xl font-black text-[#c8a96b]">
                      {tour.price}
                    </p>

                    <button className="text-[#c8a96b] font-semibold hover:translate-x-1 transition-all duration-300">
                      See All →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      </div>
  );
  
}
