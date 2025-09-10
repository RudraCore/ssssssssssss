import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AboutSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="lg:order-1">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              Our Mission
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Temple Sanathan was born from a deep reverence for spiritual traditions and the desire to make temple and festival information accessible to everyone. Our mission is to bridge the gap between ancient wisdom and modern technology.
              </p>
              <p>
                We believe that spirituality should be easily accessible, whether you're at home or traveling. Our app serves as a digital companion for your spiritual journey, helping you discover sacred places, understand festival significance, and connect with like-minded devotees.
              </p>
              <p>
                With carefully curated content and a user-friendly interface, Temple Sanathan empowers you to deepen your spiritual practice while staying connected to your cultural roots and community.
              </p>
            </div>

            {/* Values */}
            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-white text-xl">🙏</span>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Reverence</h3>
                <p className="text-gray-600 text-sm">Deep respect for spiritual traditions and sacred spaces</p>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-white text-xl">🤝</span>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Community</h3>
                <p className="text-gray-600 text-sm">Building connections among devotees worldwide</p>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-white text-xl">💡</span>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Innovation</h3>
                <p className="text-gray-600 text-sm">Using technology to preserve and share spiritual knowledge</p>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-white text-xl">🌟</span>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Authenticity</h3>
                <p className="text-gray-600 text-sm">Providing accurate and verified spiritual information</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-300/20 to-amber-300/20 rounded-3xl blur-xl transform rotate-6"></div>
              <div className="relative bg-white p-4 rounded-3xl shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1566915682737-3e97a7eed93b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIaW5kdSUyMHRlbXBsZSUyMGFyY2hpdGVjdHVyZSUyMGdvbGRlbiUyMHN1bnNldHxlbnwxfHx8fDE3NTY2MzU3Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Beautiful Hindu temple architecture at sunset"
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="absolute inset-4 bg-gradient-to-t from-orange-900/30 to-transparent rounded-2xl"></div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white text-2xl">🕉</span>
              </div>
              
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">🪔</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}