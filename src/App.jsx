import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const productsData = [
  {
    id: 1,
    name: "AI Writing Pro",
    description: "Generate high-quality content, blogs, and marketing copy in seconds.",
    price: 29,
    period: "monthly",
    tag: "Popular",
    tagColor: "bg-amber-100 text-amber-600",
    features: ["Unlimited AI generations", "Plagiarism checker", "Chrome extension"],
    icon: "✍️"
  },
  {
    id: 2,
    name: "Design Templates Pack",
    description: "Access thousands of premium UI kits, social media templates, and vector assets.",
    price: 49,
    period: "one-time",
    tag: "Trending",
    tagColor: "bg-purple-100 text-purple-600",
    features: ["1000+ templates", "Commercial license", "Lifetime updates"],
    icon: "🎨"
  },
  {
    id: 3,
    name: "Premium Stock Assets",
    description: "High-quality photos, illustrations, and 4K videos for your creative projects.",
    price: 19,
    period: "monthly",
    tag: "New",
    tagColor: "bg-green-100 text-green-600",
    features: ["10M+ assets", "Commercial license", "Priority download"],
    icon: "🖼️"
  },
  {
    id: 4,
    name: "Automation Toolkit",
    description: "Automate repetitive tasks and connect your favorite web apps seamlessly.",
    price: 79,
    period: "yearly",
    tag: "Power",
    tagColor: "bg-blue-100 text-blue-600",
    features: ["50+ Automations", "Instant triggers", "Custom workflows"],
    icon: "⚙️"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('products');
  const [cart, setCart] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAddToCart = (product) => {
    const isAlreadyInCart = cart.some((item) => item.id === product.id);
    if (isAlreadyInCart) {
      toast.warning(`${product.name} is already in your cart!`);
      return;
    }
    setCart([...cart, product]);
    toast.success(`${product.name} added to cart!`);
  };

  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    toast.error("Item removed from cart");
  };

  const handleCheckout = () => {
    setCart([]);
    toast.success("Proceeding to checkout! Cart cleared.");
  };

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans">
      
      {/* 🧭 NAVBAR */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur-md z-50">
        <div className="flex items-center justify-between px-6 md:px-16 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="w-8 h-8" />
            <span className="text-xl font-bold text-[#7C3AED]">DigiTools</span>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-[#7C3AED]">Products</a>
            <a href="#" className="hover:text-[#7C3AED]">Features</a>
            <a href="#" className="hover:text-[#7C3AED]">Pricing</a>
            <a href="#" className="hover:text-[#7C3AED]">Testimonials</a>
            <a href="#" className="hover:text-[#7C3AED]">FAQ</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:block text-sm font-medium text-slate-600 hover:text-[#7C3AED]">Login</button>
            
            {/* Cart Icon */}
            <div className="relative">
              <button className="p-2 hover:bg-slate-100 rounded-full" onClick={() => setActiveTab('cart')}>
                🛒
              </button>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#7C3AED] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {cart.length}
                </span>
              )}
            </div>

            <button className="hidden md:block bg-[#7C3AED] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#6D28D9]">
              Get Started
            </button>

            {/* Mobile Hamburger Menu */}
            <button 
              className="md:hidden p-2 text-slate-600 hover:text-[#7C3AED]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-6 py-4 space-y-3 font-medium text-slate-600">
            <a href="#" className="block hover:text-[#7C3AED]">Products</a>
            <a href="#" className="block hover:text-[#7C3AED]">Features</a>
            <a href="#" className="block hover:text-[#7C3AED]">Pricing</a>
            <a href="#" className="block hover:text-[#7C3AED]">Testimonials</a>
            <a href="#" className="block hover:text-[#7C3AED]">FAQ</a>
            <div className="border-t border-gray-100 pt-3 flex gap-4">
              <button className="text-sm font-medium text-slate-600">Login</button>
              <button className="bg-[#7C3AED] text-white px-4 py-1.5 rounded-full text-sm">Get Started</button>
            </div>
          </div>
        )}
      </nav>

      {/* 🎯 BANNER */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 text-center md:text-left">
          <span className="bg-purple-50 text-[#7C3AED] text-xs font-bold uppercase px-3 py-1 rounded-full inline-block">
            ⚡ New: AI-Powered Tools Available
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-4 leading-tight text-slate-900">
            Supercharge Your <br className="hidden md:block"/>Digital Workflow
          </h1>
          <p className="py-4 md:py-6 text-slate-500 text-base md:text-lg leading-relaxed max-w-md mx-auto md:mx-0">
            Access premium AI tools, design templates, and productivity packs in one single space. Start boosting your daily workflow today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-[#7C3AED] text-white px-6 py-3 rounded-full font-medium hover:bg-[#6D28D9]">
              Explore Products
            </button>
            <button className="border border-slate-200 px-6 py-3 rounded-full font-medium hover:bg-slate-50">
              Our Return Policy
            </button>
          </div>
        </div>
        <div className="order-1 md:order-2 relative mx-auto md:mx-0">
          <div className="absolute inset-0 bg-[#7C3AED]/20 rounded-3xl blur-3xl -z-10"></div>
          <img src="/banner.png" className="w-full max-w-sm md:max-w-md rounded-3xl shadow-2xl border border-white" alt="Workflow mockup" />
        </div>
      </div>

      {/* 📊 STATS SECTION */}
      <div className="bg-[#7C3AED] text-white py-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold">50K+</div>
            <div className="text-sm opacity-80 mt-1">Active Users</div>
          </div>
          <div className="border-y border-white/20 md:border-y-0 md:border-x py-4 md:py-0">
            <div className="text-3xl md:text-4xl font-bold">200+</div>
            <div className="text-sm opacity-80 mt-1">Premium Tools</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold">4.9</div>
            <div className="text-sm opacity-80 mt-1">Trustpilot Rating</div>
          </div>
        </div>
      </div>

      {/* 🔄 MAIN SECTION & TOGGLING */}
      <section className="py-12 md:py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">Premium Digital Tools</h2>
          <p className="text-slate-500 mb-6 max-w-xl mx-auto text-sm md:text-base">Choose from our handpicked collection. Toggle between products and your shopping cart.</p>
          
          <div className="inline-flex rounded-full border border-gray-200 p-1 bg-gray-50">
            <button 
              className={`px-6 md:px-8 py-2 md:py-2.5 text-sm font-semibold rounded-full transition-all ${activeTab === 'products' ? 'bg-[#7C3AED] text-white shadow' : 'text-slate-600'}`}
              onClick={() => setActiveTab('products')}
            >
              Products
            </button>
            <button 
              className={`px-6 md:px-8 py-2 md:py-2.5 text-sm font-semibold rounded-full transition-all ${activeTab === 'cart' ? 'bg-[#7C3AED] text-white shadow' : 'text-slate-600'}`}
              onClick={() => setActiveTab('cart')}
            >
              Cart ({cart.length})
            </button>
          </div>
        </div>

        {activeTab === 'products' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {productsData.map(product => {
              const isInCart = cart.some(item => item.id === product.id);
              return (
                <div key={product.id} className="bg-white border border-gray-100 shadow-xl shadow-gray-100/50 rounded-2xl p-6 flex flex-col">
                  <div className="flex justify-between items-start">
                    <div className="text-3xl bg-slate-50 w-12 h-12 flex items-center justify-center rounded-xl">{product.icon}</div>
                    <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${product.tagColor}`}>{product.tag}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mt-4 text-slate-850">{product.name}</h3>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">{product.description}</p>
                  
                  <div className="my-4">
                    <span className="text-3xl font-bold text-slate-900">${product.price}</span>
                    <span className="text-sm text-slate-400 font-medium"> / {product.period}</span>
                  </div>

                  <div className="border-t border-gray-100 my-2"></div>
                  
                  <ul className="text-sm text-slate-600 space-y-3 mb-6 mt-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <span className="text-emerald-500 font-bold">✓</span> {feature}
                      </li>
                    ))}
                  </ul>

                  <button 
                    onClick={() => handleAddToCart(product)} 
                    className={`mt-auto py-3 rounded-full font-semibold w-full text-sm transition-all ${isInCart ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-[#7C3AED] text-white hover:bg-[#6D28D9]'}`}
                  >
                    {isInCart ? "✓ Added to Cart" : "Buy Now"}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-xl shadow-gray-100/50">
            {cart.length === 0 ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4 opacity-30">🛒</div>
                <h3 className="text-xl font-bold text-slate-900">Your cart is empty</h3>
                <p className="text-sm text-slate-500 mt-1">Navigate to the products tab and add items to your cart.</p>
                <button onClick={() => setActiveTab('products')} className="bg-[#7C3AED] text-white px-6 py-2 rounded-full text-sm font-medium mt-6 hover:bg-[#6D28D9]">Go to Products</button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-bold mb-6 text-slate-900">Your Cart ({cart.length})</h3>
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between border-b border-gray-100 pb-4">
                      <div className="flex items-center gap-4">
                        <div className="text-2xl bg-slate-50 w-12 h-12 flex items-center justify-center rounded-xl">{item.icon}</div>
                        <div>
                          <h4 className="font-bold text-slate-800 text-sm md:text-base">{item.name}</h4>
                          <span className="text-xs text-slate-400 capitalize font-medium">{item.period}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 md:gap-6">
                        <span className="font-bold text-slate-900 text-sm md:text-base">${item.price}</span>
                        <button 
                          onClick={() => handleRemoveFromCart(item.id)}
                          className="text-xs md:text-sm text-rose-500 font-medium hover:text-rose-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-between items-center">
                  <span className="text-slate-500 font-medium text-sm md:text-base">Estimated Total:</span>
                  <span className="text-2xl md:text-3xl font-extrabold text-[#7C3AED]">${totalPrice}</span>
                </div>

                <button 
                  onClick={handleCheckout} 
                  className="bg-[#7C3AED] text-white w-full py-3.5 rounded-full font-semibold mt-6 hover:bg-[#6D28D9]"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 🪜 STEPS SECTION */}
      <section className="py-12 md:py-20 bg-slate-50/50 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-8 md:mb-12 text-slate-900">Get Started In 3 Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl shadow-slate-100 hover:-translate-y-1 transition-transform border border-gray-50">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-purple-50 text-[#7C3AED] rounded-full flex items-center justify-center text-xl md:text-2xl mx-auto mb-4 font-bold">1</div>
              <h3 className="font-bold text-base md:text-lg mb-1">Create Account</h3>
              <p className="text-slate-500 text-xs md:text-sm">Join our community of over 50k+ creators and digital professionals.</p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl shadow-slate-100 hover:-translate-y-1 transition-transform border border-purple-100 relative">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-purple-50 text-[#7C3AED] rounded-full flex items-center justify-center text-xl md:text-2xl mx-auto mb-4 font-bold">2</div>
              <h3 className="font-bold text-base md:text-lg mb-1">Choose Products</h3>
              <p className="text-slate-500 text-xs md:text-sm">Select from our wide range of AI writing, design, and automation tools.</p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl shadow-slate-100 hover:-translate-y-1 transition-transform border border-gray-50">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-purple-50 text-[#7C3AED] rounded-full flex items-center justify-center text-xl md:text-2xl mx-auto mb-4 font-bold">3</div>
              <h3 className="font-bold text-base md:text-lg mb-1">Start Creating</h3>
              <p className="text-slate-500 text-xs md:text-sm">Instantly access your tools and boost your daily productivity workflow.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 💰 PRICING SECTION */}
      <section className="py-12 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Simple, Transparent Pricing</h2>
            <p className="text-slate-500 mt-2 text-sm md:text-base">No hidden fees. Choose the plan that fits your needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-sm md:max-w-none mx-auto">
            {/* Plan 1 */}
            <div className="border border-gray-100 rounded-3xl p-6 md:p-8 flex flex-col shadow-xl shadow-gray-100/40">
              <h3 className="text-lg font-bold text-slate-800">Starter</h3>
              <div className="text-3xl md:text-4xl font-extrabold my-4 text-slate-900">$0 <span className="text-sm font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-3 mb-6 md:mb-8 flex-grow text-sm text-slate-600">
                <li>✓ Access to Free Tools</li>
                <li>✓ Standard Support</li>
                <li>✓ 1 User Account</li>
              </ul>
              <button className="border border-slate-200 text-slate-700 py-3 rounded-full font-semibold hover:bg-slate-50 transition text-sm">Get Started Free</button>
            </div>
            {/* Plan 2 */}
            <div className="border-2 border-[#7C3AED] rounded-3xl p-6 md:p-8 flex flex-col relative bg-purple-50 shadow-xl shadow-purple-100/40">
              <span className="bg-[#7C3AED] text-white text-xs font-bold px-3 py-1 rounded-full absolute top-4 right-4">POPULAR</span>
              <h3 className="text-lg font-bold text-slate-800">Pro</h3>
              <div className="text-3xl md:text-4xl font-extrabold my-4 text-slate-900">$29 <span className="text-sm font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-3 mb-6 md:mb-8 flex-grow text-sm text-slate-600">
                <li>✓ All Premium Tools</li>
                <li>✓ Priority Support</li>
                <li>✓ Unlimited Projects</li>
              </ul>
              <button className="bg-[#7C3AED] text-white py-3 rounded-full font-semibold hover:bg-[#6D28D9] transition text-sm">Start Pro Trial</button>
            </div>
            {/* Plan 3 */}
            <div className="border border-gray-100 rounded-3xl p-6 md:p-8 flex flex-col shadow-xl shadow-gray-100/40">
              <h3 className="text-lg font-bold text-slate-800">Enterprise</h3>
              <div className="text-3xl md:text-4xl font-extrabold my-4 text-slate-900">$99 <span className="text-sm font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-3 mb-6 md:mb-8 flex-grow text-sm text-slate-600">
                <li>✓ Custom Tool Integration</li>
                <li>✓ Dedicated Account Manager</li>
                <li>✓ API Access</li>
              </ul>
              <button className="border border-slate-200 text-slate-700 py-3 rounded-full font-semibold hover:bg-slate-50 transition text-sm">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* 🚀 CALL TO ACTION (CTA) SECTION */}
      <section className="bg-[#7C3AED] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready To Transform Your Workflow?
          </h2>
          <p className="text-purple-100 text-sm md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of professionals who are already using Digitools to work smarter. 
            Start your free trial today.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button className="bg-white text-[#7C3AED] px-8 py-3.5 rounded-full font-bold hover:bg-purple-50 transition-colors w-full sm:w-auto">
              Explore Products
            </button>
            <button className="border border-white/40 text-white px-8 py-3.5 rounded-full font-bold hover:bg-white/10 transition-colors w-full sm:w-auto">
              View Pricing
            </button>
          </div>
          
          <p className="text-purple-200 text-xs md:text-sm opacity-80">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </section>

      {/* 🦶 FOOTER */}
      <footer className="bg-[#0B132B] text-white pt-12 pb-6 px-6 md:px-16 mt-auto">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
            <div className="md:col-span-5">
              <h2 className="text-2xl font-bold mb-3">DigiTools</h2>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                Premium digital tools for creators, professionals, and businesses. Work smarter with our suite of powerful tools.
              </p>
            </div>
            <div className="md:col-span-2 text-sm">
              <h3 className="font-semibold mb-3">Product</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Templates</a></li>
              </ul>
            </div>
            <div className="md:col-span-2 text-sm">
              <h3 className="font-semibold mb-3">Company</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div className="md:col-span-3 text-sm">
              <h3 className="font-semibold mb-3">Resources</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Community</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 border-t border-slate-800 pt-6 gap-4">
            <div>
              <h3 className="font-semibold mb-2 text-sm">Social Links</h3>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-200"><span className="font-bold text-xs">IG</span></a>
                <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-200"><span className="font-bold text-xs">FB</span></a>
                <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-200"><span className="font-bold text-xs">𝕏</span></a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-3">
            <p>© 2026 Digitools. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <ToastContainer position="top-right" autoClose={1500} />
    </div>
  );
}