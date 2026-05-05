import Image from "next/image";



  const destinations = [
    { name: 'Belgium', listings: '25 Listings' },
    { name: 'Island', listings: '15 Listings' },
    { name: 'Thailand', listings: '22 Listings' },
    { name: 'Maldives', listings: '12 Listings' },
    { name: 'Hawaiiiii', listings: '25 Listings' },
  ];
  
export default function destination() {

  

  return (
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

  

  );
}
