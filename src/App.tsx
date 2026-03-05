import { useState } from 'react'
import { Flame, Wine, Sparkles, MessageCircle, Instagram, Mail, Phone } from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState<'candles' | 'mocktails'>('candles')

  const candles = [
    {
      name: "Lavender Dreams",
      description: "Calming lavender essence with vanilla notes",
      price: "$28",
      image: "🕯️"
    },
    {
      name: "Citrus Sunrise",
      description: "Bright orange and lemon with a hint of ginger",
      price: "$32",
      image: "🕯️"
    },
    {
      name: "Forest Retreat",
      description: "Pine, cedar, and eucalyptus blend",
      price: "$30",
      image: "🕯️"
    },
    {
      name: "Custom Creation",
      description: "Design your own signature scent",
      price: "From $35",
      image: "✨"
    }
  ]

  const mocktails = [
    {
      name: "Tropical Sunset",
      description: "Pineapple, passion fruit & coconut cream",
      serves: "2-4 guests",
      image: "🍹"
    },
    {
      name: "Garden Fresh",
      description: "Cucumber, mint & elderflower sparkle",
      serves: "2-4 guests",
      image: "🍹"
    },
    {
      name: "Berry Bliss",
      description: "Mixed berries with rosemary & honey",
      serves: "2-4 guests",
      image: "🍹"
    },
    {
      name: "Event Package",
      description: "Full mocktail bar setup for your event",
      serves: "20+ guests",
      image: "🎉"
    }
  ]

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Flame className="text-white" size={20} />
            </div>
            <span className="text-2xl font-bold text-stone-900">
              Pneuma<span className="text-amber-500">Lux</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-stone-600 hover:text-amber-500 transition-colors">Products</a>
            <a href="#about" className="text-stone-600 hover:text-amber-500 transition-colors">About</a>
            <a href="#contact" className="text-stone-600 hover:text-amber-500 transition-colors">Contact</a>
            <button className="px-6 py-2 rounded-full bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-colors">
              Book Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-stone-50 opacity-60" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-amber-200 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-orange-200 rounded-full blur-3xl opacity-20" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold mb-8">
              <Sparkles size={16} />
              Artisanal Experiences
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-stone-900 mb-6 leading-tight">
              Illuminate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
                Special Moments
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-stone-600 mb-12 leading-relaxed max-w-3xl mx-auto">
              Hand-crafted custom candles and curated mocktail experiences that transform ordinary occasions into extraordinary memories.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#products" className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold text-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all hover:-translate-y-1">
                Explore Products
              </a>
              <a href="#contact" className="px-8 py-4 rounded-full bg-white text-stone-900 border-2 border-stone-200 font-semibold text-lg hover:bg-stone-50 transition-all">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-stone-900 mb-4">
              Our Signature Offerings
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Choose from our curated collection or create something uniquely yours
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveTab('candles')}
              className={`flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all ${
                activeTab === 'candles'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              <Flame size={20} />
              Custom Candles
            </button>
            <button
              onClick={() => setActiveTab('mocktails')}
              className={`flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all ${
                activeTab === 'mocktails'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              <Wine size={20} />
              Mocktail Setups
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {activeTab === 'candles' ? (
              candles.map((candle, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-stone-50 to-amber-50 rounded-3xl p-8 border border-stone-200 hover:border-amber-300 transition-all hover:shadow-xl hover:-translate-y-2"
                >
                  <div className="text-6xl mb-4">{candle.image}</div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-2">{candle.name}</h3>
                  <p className="text-stone-600 mb-4">{candle.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-amber-600">{candle.price}</span>
                    <button className="px-4 py-2 rounded-full bg-amber-500 text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Order
                    </button>
                  </div>
                </div>
              ))
            ) : (
              mocktails.map((mocktail, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-stone-50 to-orange-50 rounded-3xl p-8 border border-stone-200 hover:border-orange-300 transition-all hover:shadow-xl hover:-translate-y-2"
                >
                  <div className="text-6xl mb-4">{mocktail.image}</div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-2">{mocktail.name}</h3>
                  <p className="text-stone-600 mb-2">{mocktail.description}</p>
                  <p className="text-sm text-stone-500 mb-4">{mocktail.serves}</p>
                  <button className="w-full px-4 py-2 rounded-full bg-orange-500 text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Book Setup
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-bold text-stone-900 mb-6">
                Crafted with Love, <br />
                <span className="text-amber-600">Illuminated by Passion</span>
              </h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                At Pneuma Lux, we believe every moment deserves to be special. Our hand-poured candles and expertly crafted mocktails are more than products—they're experiences designed to elevate your celebrations and everyday moments alike.
              </p>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                Whether you're looking for the perfect scent to set the mood or a stunning mocktail bar for your event, we bring artistry, quality, and personal touch to everything we create.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-600 mb-2">500+</div>
                  <div className="text-sm text-stone-600">Candles Crafted</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-600 mb-2">100+</div>
                  <div className="text-sm text-stone-600">Events Served</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-600 mb-2">5★</div>
                  <div className="text-sm text-stone-600">Rating</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-amber-200 to-orange-300 flex items-center justify-center">
                <Sparkles size={120} className="text-white opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-stone-900 mb-4">
              Let's Create Magic Together
            </h2>
            <p className="text-xl text-stone-600">
              Ready to order or have questions? Get in touch!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <a href="mailto:hello@pneumalux.com" className="flex flex-col items-center p-8 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 transition-all group">
              <Mail className="text-amber-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
              <span className="font-semibold text-stone-900">Email Us</span>
              <span className="text-sm text-stone-600">hello@pneumalux.com</span>
            </a>

            <a href="tel:+1234567890" className="flex flex-col items-center p-8 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 transition-all group">
              <Phone className="text-amber-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
              <span className="font-semibold text-stone-900">Call Us</span>
              <span className="text-sm text-stone-600">+1 (234) 567-890</span>
            </a>

            <a href="https://instagram.com/pneumalux" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-8 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 transition-all group">
              <Instagram className="text-amber-500 mb-4 group-hover:scale-110 transition-transform" size={32} />
              <span className="font-semibold text-stone-900">Follow Us</span>
              <span className="text-sm text-stone-600">@pneumalux</span>
            </a>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl p-12 text-center text-white">
            <MessageCircle size={48} className="mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4">Ready to Order?</h3>
            <p className="text-lg mb-6 opacity-90">
              Send us a message and we'll help you create the perfect experience
            </p>
            <button className="px-8 py-4 rounded-full bg-white text-amber-600 font-semibold text-lg hover:bg-stone-50 transition-colors">
              Start Your Order
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <Flame size={20} />
              </div>
              <span className="text-2xl font-bold">
                Pneuma<span className="text-amber-400">Lux</span>
              </span>
            </div>

            <div className="text-center md:text-right">
              <p className="text-stone-400 text-sm">
                © {new Date().getFullYear()} Pneuma Lux. All rights reserved.
              </p>
              <p className="text-stone-500 text-xs mt-1">
                Handcrafted with care in Columbus, Ohio
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
