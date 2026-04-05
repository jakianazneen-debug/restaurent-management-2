import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiShoppingCart, FiUser, FiStar, FiClock, FiAward, FiHeart, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { BiLeaf, BiPackage } from 'react-icons/bi';
import { FaPizzaSlice, FaLeaf, FaCarrot } from 'react-icons/fa';
import { useAuthStore, useCartStore, FoodItem } from './store/useStore';
import { foods, reviews } from './data/foods';

// Modals
import SignInModal from './components/SignInModal';
import SignUpModal from './components/SignUpModal';
import CartModal from './components/CartModal';
import FoodDetailModal from './components/FoodDetailModal';
import BookTableModal from './components/BookTableModal';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showBookTable, setShowBookTable] = useState(false);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  const { isSignedIn, user, signOut } = useAuthStore();
  const cartCount = useCartStore((state) => state.getCount());
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
    setIsMenuOpen(false);
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % Math.ceil(foods.length / 4));
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + Math.ceil(foods.length / 4)) % Math.ceil(foods.length / 4));

  return (
    <div className="min-h-screen bg-[#FFFAF5] font-sans">
      {/* Navbar */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <FaPizzaSlice className="text-white text-lg" />
              </div>
              <span className={`text-2xl font-bold ${isScrolled ? 'text-gray-800' : 'text-gray-800'}`}>
                Foody<span className="text-orange-500">.</span>
              </span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['home', 'menu', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium transition-colors ${
                    activeSection === item ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'
                  }`}
                >
                  {item === 'home' ? 'Home' : item === 'about' ? 'About Us' : item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowCart(true)}
                className="relative p-2 hover:bg-orange-100 rounded-full transition-colors"
              >
                <FiShoppingCart className="text-gray-700 text-xl" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {isSignedIn ? (
                <div className="relative group">
                  <button className="flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full hover:bg-orange-200 transition-colors">
                    <FiUser className="text-orange-500" />
                    <span className="font-medium text-gray-700 hidden sm:inline">{user?.name?.split(' ')[0]}</span>
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="font-medium text-gray-800">{user?.name}</p>
                      <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => signOut()}
                      className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowSignIn(true)}
                  className="hidden sm:block px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium rounded-full hover:shadow-lg hover:scale-105 active:scale-95 transition-all"
                >
                  Sign Up
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 hover:bg-orange-100 rounded-full transition-colors"
              >
                {isMenuOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100"
            >
              <div className="px-4 py-4 space-y-2">
                {['home', 'menu', 'about', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left px-4 py-3 rounded-xl hover:bg-orange-50 transition-colors capitalize"
                  >
                    {item === 'home' ? 'Home' : item === 'about' ? 'About Us' : item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
                {!isSignedIn && (
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      setShowSignIn(true);
                    }}
                    className="w-full mt-2 px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium rounded-xl"
                  >
                    Sign Up
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Floating Decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ y: [-10, 10, -10], rotate: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-32 left-10 text-5xl opacity-60"
          >
            🍃
          </motion.div>
          <motion.div
            animate={{ y: [10, -10, 10], rotate: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-48 right-20 text-4xl opacity-50"
          >
            🍀
          </motion.div>
          <motion.div
            animate={{ y: [-5, 15, -5], x: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-40 left-1/4 text-3xl opacity-40"
          >
            🌿
          </motion.div>
          <motion.div
            animate={{ y: [5, -15, 5], rotate: [0, 15, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/3 right-1/4 text-4xl opacity-50"
          >
            🥬
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full">
                <FaLeaf className="text-orange-500" />
                <span className="text-sm font-medium text-orange-700">100% Authentic Italian</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                It's not just{' '}
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Food</span>
                ,<br />
                It's an{' '}
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Experience</span>
              </h1>

              <p className="text-xl text-gray-600 max-w-lg">
                Discover the authentic taste of Italy with our handcrafted dishes made from the finest ingredients.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection('menu')}
                  className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
                >
                  View Menu
                </button>
                <button
                  onClick={() => setShowBookTable(true)}
                  className="px-8 py-4 bg-white text-gray-800 font-semibold rounded-full border-2 border-gray-200 hover:border-orange-500 hover:text-orange-500 transition-all"
                >
                  Book a Table
                </button>
              </div>

              {/* Reviews */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-3">
                  {reviews.map((review, i) => (
                    <img
                      key={i}
                      src={review.avatar}
                      alt={review.name}
                      className="w-12 h-12 rounded-full border-3 border-white object-cover"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="text-yellow-400 fill-yellow-400" size={16} />
                    ))}
                    <span className="ml-2 font-semibold text-gray-800">4.9</span>
                  </div>
                  <p className="text-sm text-gray-500">from 2,500+ reviews</p>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <motion.img
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600"
                  alt="Delicious Pasta"
                  className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl"
                />
              </div>

              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute top-10 -left-4 lg:-left-10 bg-white rounded-2xl shadow-xl p-4 z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <BiLeaf className="text-green-500 text-2xl" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Fresh Ingredients</p>
                    <p className="font-bold text-gray-800">100% Organic</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="absolute bottom-10 -right-4 lg:-right-10 bg-white rounded-2xl shadow-xl p-4 z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <FiAward className="text-orange-500 text-2xl" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Top Rated</p>
                    <p className="font-bold text-gray-800">Since 2010</p>
                  </div>
                </div>
              </motion.div>

              {/* Background Decorative Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-orange-200 to-red-200 rounded-full -z-10 opacity-50 blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
              Our Menu
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Explore Our <span className="text-orange-500">Delicious</span> Dishes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Each dish is crafted with passion using the finest ingredients for an unforgettable culinary experience.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['All', 'Pasta', 'Pizza', 'Salads', 'Seafood', 'Desserts'].map((cat, i) => (
              <button
                key={cat}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  i === 0
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Food Carousel */}
          <div className="relative">
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all"
            >
              <FiChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all"
            >
              <FiChevronRight size={24} />
            </button>

            {/* Food Cards */}
            <div className="overflow-hidden px-4">
              <motion.div
                className="flex gap-6"
                animate={{ x: `-${currentSlide * 25}%` }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              >
                {foods.map((food) => (
                  <motion.div
                    key={food.id}
                    whileHover={{ y: -10 }}
                    className="flex-shrink-0 w-[280px] bg-white rounded-3xl shadow-lg overflow-hidden group cursor-pointer"
                    onClick={() => setSelectedFood(food)}
                  >
                    {/* Food Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={food.image}
                        alt={food.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Offer Badge */}
                      <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-green-400 to-green-500 text-white text-sm font-bold rounded-full animate-pulse">
                        5% OFF
                      </div>
                      {/* Veg/Non-Veg Badge */}
                      <div className="absolute top-4 right-4 px-2 py-1 bg-white/90 backdrop-blur rounded-full">
                        {food.isVeg ? (
                          <div className="flex items-center gap-1">
                            <FaLeaf className="text-green-500" size={12} />
                            <span className="text-xs font-medium text-green-600">Veg</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <FaCarrot className="text-red-500" size={12} />
                            <span className="text-xs font-medium text-red-600">Non</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold text-gray-800">{food.name}</h3>
                        <div className="flex items-center gap-1">
                          <FiStar className="text-yellow-400 fill-yellow-400" size={14} />
                          <span className="text-sm font-medium text-gray-600">{food.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-500 text-sm mb-4">{food.desc}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-orange-500">${food.price}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(food);
                          }}
                          className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                        >
                          <FiShoppingCart size={18} />
                          Add
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* View Full Menu Button */}
          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-gray-800 text-white font-semibold rounded-full hover:bg-gray-900 transition-all">
              View Full Menu →
            </button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-gray-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Stats & Story */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm font-medium mb-6">
                About Foody
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                A Passion for <span className="text-orange-500">Authentic</span> Italian Cuisine
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Since 2010, Foody has been serving the authentic taste of Italy to our beloved customers. 
                Our journey began with a simple dream: to bring the warmth and flavors of traditional 
                Italian cooking to every table.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Every dish tells a story, from our hand-rolled pasta to our wood-fired pizzas. 
                We source the finest ingredients, many imported directly from Italy, to ensure 
                an authentic experience in every bite.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-white/5 rounded-2xl backdrop-blur">
                  <p className="text-4xl font-bold text-orange-500 mb-1">14+</p>
                  <p className="text-sm text-gray-400">Years Experience</p>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-2xl backdrop-blur">
                  <p className="text-4xl font-bold text-orange-500 mb-1">50+</p>
                  <p className="text-sm text-gray-400">Menu Items</p>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-2xl backdrop-blur">
                  <p className="text-4xl font-bold text-orange-500 mb-1">25K+</p>
                  <p className="text-sm text-gray-400">Happy Customers</p>
                </div>
              </div>

              <button
                onClick={() => setShowBookTable(true)}
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                Reserve a Table
              </button>
            </motion.div>

            {/* Right - Gallery */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >  
            <img
                src="https://i.pinimg.com/736x/8d/bd/8e/8dbd8e4dcea56c6cec34c27708a76c3d.jpg"
                alt="Wine Selection"
                className="rounded-3xl shadow-2xl w-full h-64 object-cover  mb-24"
              />
                 
              <img
                src="https://i.pinimg.com/736x/2f/b7/27/2fb7275653ba8a8afc99eed7ecaf6e3e.jpg"
                alt="Chef Cooking"
                className="rounded-3xl shadow-2xl w-full h-64 object-cover mt-8"
              />
              <img
                src="https://i.pinimg.com/736x/a3/a2/b6/a3a2b602c7119a7cdbdfc4211dba8151.jpg"
                alt="Fine Dining"
                className="rounded-3xl shadow-2xl w-full h-64 object-cover -mt-8"
              />
              <img
                src="https://i.pinimg.com/736x/9e/ed/6b/9eed6b469461df52ce88408beaf6f5ea.jpg"
                alt="Wine Selection"
                className="rounded-3xl shadow-2xl w-full h-64 object-cover mt-4"
              />
            </motion.div>
          </div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-6 mt-20"
          >
            {[
              { icon: <BiPackage size={32} />, title: 'Fresh Ingredients', desc: 'Locally sourced and imported from Italy' },
              { icon: <FiAward size={32} />, title: 'Award Winning', desc: 'Recognized for culinary excellence' },
              { icon: <FiClock size={32} />, title: 'Quick Service', desc: 'Average 15 min preparation time' },
              { icon: <FiHeart size={32} />, title: 'Made with Love', desc: 'Every dish crafted with passion' },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 bg-white/5 backdrop-blur rounded-2xl text-center hover:bg-white/10 transition-colors"
              >
                <div className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-orange-500">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              What Our <span className="text-orange-500">Customers</span> Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <FiStar key={j} className="text-yellow-400 fill-yellow-400" size={18} />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-gray-800">{review.name}</p>
                    <p className="text-sm text-gray-500">Verified Customer</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
              Contact Us
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Get in <span className="text-orange-500">Touch</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Have questions or want to make a reservation? We'd love to hear from you!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { title: 'Location', icon: '📍', desc: '123 Italian Street, Gourmet District, NY 10001' },
              { title: 'Phone', icon: '📞', desc: '+1 (555) 123-4567' },
              { title: 'Email', icon: '✉️', desc: 'hello@foody.com' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-8 bg-gray-900 rounded-3xl text-white max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Opening Hours</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-gray-400">Monday - Friday</p>
                <p className="text-xl font-semibold">11:00 AM - 10:00 PM</p>
              </div>
              <div>
                <p className="text-gray-400">Saturday - Sunday</p>
                <p className="text-xl font-semibold">10:00 AM - 11:00 PM</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                  <FaPizzaSlice className="text-white text-lg" />
                </div>
                <span className="text-2xl font-bold">
                  Foody<span className="text-orange-500">.</span>
                </span>
              </div>
              <p className="text-gray-400">
                Bringing authentic Italian flavors to your table since 2010.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-orange-500 transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('menu')} className="hover:text-orange-500 transition-colors">Menu</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-orange-500 transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-orange-500 transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {['FB', 'TW', 'IG', 'YT'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2024 Foody. All rights reserved. Made with ❤️</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <SignInModal
        isOpen={showSignIn}
        onClose={() => setShowSignIn(false)}
        onSwitchToSignUp={() => {
          setShowSignIn(false);
          setShowSignUp(true);
        }}
      />
      <SignUpModal
        isOpen={showSignUp}
        onClose={() => setShowSignUp(false)}
        onSwitchToSignIn={() => {
          setShowSignUp(false);
          setShowSignIn(true);
        }}
      />
      <CartModal
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        onCheckout={() => {}}
      />
      <FoodDetailModal
        isOpen={selectedFood !== null}
        onClose={() => setSelectedFood(null)}
        food={selectedFood}
      />
      <BookTableModal
        isOpen={showBookTable}
        onClose={() => setShowBookTable(false)}
      />
    </div>
  );
}
