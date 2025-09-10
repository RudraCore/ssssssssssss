import { ImageWithFallback } from "./figma/ImageWithFallback";

export function PreviewSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Experience the App
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore temples, discover festivals, and connect with your spiritual community 
            through our beautifully designed mobile experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 items-center max-w-5xl mx-auto">
          {/* Phone mockup 1 */}
          <div className="relative mx-auto">
            <div className="relative w-64 h-[520px]">
              {/* Phone frame */}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] shadow-2xl">
                <div className="absolute inset-2 bg-black rounded-[2.5rem] overflow-hidden">
                  {/* Screen content */}
                  <div className="w-full h-full bg-gradient-to-br from-orange-100 to-amber-100 flex flex-col items-center justify-center p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl mb-4 flex items-center justify-center">
                      <span className="text-white text-xl">🏛️</span>
                    </div>
                    <h3 className="text-sm font-bold text-gray-800 mb-2">Temple Search</h3>
                    <p className="text-xs text-gray-600 text-center">Find temples near you</p>
                    <div className="mt-6 space-y-2 w-full">
                      <div className="h-2 bg-orange-200 rounded"></div>
                      <div className="h-2 bg-orange-300 rounded w-3/4"></div>
                      <div className="h-2 bg-orange-200 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phone mockup 2 - Center (larger) */}
          <div className="relative mx-auto md:scale-110">
            <div className="relative w-64 h-[520px]">
              {/* Phone frame */}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] shadow-2xl">
                <div className="absolute inset-2 bg-black rounded-[2.5rem] overflow-hidden">
                  {/* Screen content */}
                  <div className="w-full h-full">
                    <ImageWithFallback 
                      src="https://images.unsplash.com/photo-1599994517285-41372524643a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjB0ZW1wbGUlMjBIaW5kdSUyMHNwaXJpdHVhbCUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTY2MzU3MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Temple Sanathan App Interface"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phone mockup 3 */}
          <div className="relative mx-auto">
            <div className="relative w-64 h-[520px]">
              {/* Phone frame */}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900 rounded-[3rem] shadow-2xl">
                <div className="absolute inset-2 bg-black rounded-[2.5rem] overflow-hidden">
                  {/* Screen content */}
                  <div className="w-full h-full bg-gradient-to-br from-amber-100 to-orange-100 flex flex-col items-center justify-center p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl mb-4 flex items-center justify-center">
                      <span className="text-white text-xl">🎉</span>
                    </div>
                    <h3 className="text-sm font-bold text-gray-800 mb-2">Festival Calendar</h3>
                    <p className="text-xs text-gray-600 text-center">Never miss a celebration</p>
                    <div className="mt-6 grid grid-cols-3 gap-1 w-full">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className={`h-6 rounded ${i === 4 ? 'bg-orange-400' : 'bg-orange-200'}`}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature highlights */}
        <div className="mt-20 grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-white">📱</span>
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Intuitive Design</h3>
            <p className="text-sm text-gray-600">Clean and spiritual interface for seamless navigation</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-white">⚡</span>
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Fast Performance</h3>
            <p className="text-sm text-gray-600">Quick access to temples and festivals information</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-white">🔒</span>
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Secure & Reliable</h3>
            <p className="text-sm text-gray-600">Your spiritual journey protected with modern security</p>
          </div>
        </div>
      </div>
    </section>
  );
}