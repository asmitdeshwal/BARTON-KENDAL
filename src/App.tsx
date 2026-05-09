/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Star,
  Quote,
  Menu,
  X,
  Search, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ChevronRight, 
  Home, 
  Key, 
  TrendingUp, 
  UserCheck, 
  Facebook, 
  Instagram, 
  Twitter,
  Bath,
  BedDouble,
  Square,
  ArrowRight
} from "lucide-react";
import { useState, useEffect } from "react";

// --- Components ---

const Logo = ({ light = false }: { light?: boolean }) => (
  <div className="flex items-center gap-3">
    <div className={`font-display font-extrabold text-lg leading-tight uppercase tracking-tight ${light ? 'text-white' : 'text-white'}`}>
      <span className="block">Adamsons</span>
      <span className="block">Barton Kendal</span>
    </div>
  </div>
);

interface Property {
  image: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  type: string;
}

interface PropertyCardProps extends Property {
  key?: number;
}

const PropertyCard = ({ 
  image, 
  price, 
  address, 
  beds, 
  baths, 
  type 
}: PropertyCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    className="bg-white border border-slate-grey/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
  >
    <div className="relative h-64 overflow-hidden">
      <img src={image} alt={address} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute top-4 left-4 bg-charcoal text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1">
        {type}
      </div>
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2">
        <p className="text-charcoal font-display font-extrabold text-xl">{price}</p>
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-charcoal text-lg mb-2 line-clamp-1">{address}</h3>
      <div className="flex items-center gap-4 text-slate-grey text-sm mb-6">
        <span className="flex items-center gap-1.5"><BedDouble size={16} /> {beds} Beds</span>
        <span className="flex items-center gap-1.5"><Bath size={16} /> {baths} Baths</span>
      </div>
      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3 bg-white border-2 border-amber text-amber font-bold uppercase tracking-wider text-sm hover:bg-amber hover:text-white transition-colors flex items-center justify-center gap-2 group-hover:bg-amber group-hover:text-white"
      >
        View Details <ArrowRight size={16} />
      </motion.button>
    </div>
  </motion.div>
);

const ReviewCard = ({ name, rating, text, date }: { name: string, rating: number, text: string, date: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white p-8 border border-slate-grey/10 shadow-sm relative group"
  >
    <Quote className="absolute top-6 right-8 text-amber/10 w-12 h-12 group-hover:text-amber/20 transition-colors" />
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={16} className={i < rating ? "fill-amber text-amber" : "text-slate-grey/20"} />
      ))}
    </div>
    <p className="text-charcoal mb-6 font-sans italic leading-relaxed line-clamp-4">"{text}"</p>
    <div>
      <h4 className="text-charcoal text-sm font-bold uppercase tracking-widest">{name}</h4>
      <p className="text-slate-grey text-[10px] uppercase font-medium mt-1">{date}</p>
    </div>
  </motion.div>
);
const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 text-center">
    <motion.div 
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      className={`h-1.5 w-24 mx-auto mb-6 bg-amber`}
    />
    <h2 className={`text-4xl md:text-5xl mb-4 ${light ? 'text-white' : 'text-charcoal'}`}>{title}</h2>
    {subtitle && <p className={`text-lg max-w-2xl mx-auto font-sans ${light ? 'text-white/70' : 'text-slate-grey'}`}>{subtitle}</p>}
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'buy' | 'rent'>('buy');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000000 });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  const formatPrice = (val: number) => {
    if (val >= 1000000) return `£${(val / 1000000).toFixed(1)}M+`;
    return `£${val.toLocaleString()}`;
  };

  const featuredProperties: Property[] = [
    {
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800",
      price: "£425,000",
      address: "Mellalieu Street, Middleton",
      beds: 4,
      baths: 2,
      type: "For Sale"
    },
    {
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
      price: "£285,000",
      address: "Manchester Old Road, Rhodes",
      beds: 3,
      baths: 1,
      type: "For Sale"
    },
    {
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
      price: "£1,250 pcm",
      address: "The Croft, Alkrington",
      beds: 2,
      baths: 2,
      type: "To Rent"
    },
    {
      image: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80&w=800",
      price: "£350,000",
      address: "Townley Street, Middleton",
      beds: 3,
      baths: 2,
      type: "For Sale"
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-amber selection:text-white">
      {/* --- Top Bar --- */}
      <div className="bg-charcoal text-white py-3 px-6 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-medium tracking-widest uppercase">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Phone size={14} className="text-amber" /> 0161 643 9617</span>
            <span className="flex items-center gap-2"><Mail size={14} className="text-amber" /> middleton@abkendal.com</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2"><Clock size={14} className="text-amber" /> Mon - Fri: 9:00 - 17:30</span>
          </div>
        </div>
      </div>

      {/* --- Header --- */}
      <header className="sticky top-0 z-50 bg-charcoal shadow-md">
        <nav className="max-w-7xl mx-auto px-6 h-24 flex justify-between items-center text-white">
          <Logo />
          
          <div className="hidden lg:flex items-center gap-8 font-display font-bold text-sm uppercase tracking-wider">
            <a href="#home" className="hover:text-amber transition-colors">Home</a>
            <a href="#sales" className="hover:text-amber transition-colors">Sales</a>
            <a href="#lettings" className="hover:text-amber transition-colors">Lettings</a>
            <a href="#valuation" className="hover:text-amber transition-colors">Valuation</a>
            <a href="#contact" className="hover:text-amber transition-colors">Contact</a>
            
            <motion.a 
              href="#valuation" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-amber text-white px-8 py-3 hover:bg-white hover:text-charcoal transition-all duration-300 shadow-lg shadow-amber/20 font-display font-bold text-sm uppercase tracking-wider"
            >
              Book a Valuation
            </motion.a>
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2 border border-white/20 hover:bg-white/10 transition-colors z-[60]"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* --- Mobile Menu Overlay --- */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-50 bg-charcoal flex flex-col items-center justify-center p-8 lg:hidden"
            >
              <div className="flex flex-col items-center gap-8 text-center">
                <nav className="flex flex-col gap-6 font-display font-bold text-2xl uppercase tracking-widest text-white">
                  <motion.a 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    href="#home" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-amber transition-colors"
                  >
                    Home
                  </motion.a>
                  <motion.a 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    href="#sales" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-amber transition-colors"
                  >
                    Sales
                  </motion.a>
                  <motion.a 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    href="#lettings" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-amber transition-colors"
                  >
                    Lettings
                  </motion.a>
                  <motion.a 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    href="#valuation" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-amber transition-colors"
                  >
                    Valuation
                  </motion.a>
                  <motion.a 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    href="#contact" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-amber transition-colors"
                  >
                    Contact
                  </motion.a>
                </nav>
                
                <motion.a 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  href="#valuation"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-8 bg-amber text-white px-12 py-4 font-bold uppercase tracking-widest text-lg hover:bg-white hover:text-charcoal transition-all shadow-xl shadow-amber/20"
                >
                  Book a Valuation
                </motion.a>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ delay: 0.7 }}
                  className="mt-12 flex flex-col gap-2 text-[10px] uppercase tracking-widest text-white/60"
                >
                  <span>0161 643 9617</span>
                  <span>middleton@abkendal.com</span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* --- Hero Section --- */}
      <section id="home" className="relative min-h-[90vh] md:h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-charcoal/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1920" 
          alt="Manchester Residential" 
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-[pulse_10s_ease-in-out_infinite]"
        />
        
        <div className="relative z-20 text-center px-6 max-w-5xl py-20 lg:py-0">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-4xl sm:text-5xl md:text-7xl lg:text-8xl mb-8 leading-[1] md:leading-[0.95] drop-shadow-2xl"
          >
            Your Trusted <br className="hidden sm:block" /> Property Experts <br className="hidden sm:block" /> <span className="text-amber italic">in Middleton</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-2 md:p-4 shadow-2xl max-w-4xl mx-auto"
          >
            <div className="flex mb-4">
              <button 
                onClick={() => setActiveTab('buy')}
                className={`flex-1 py-3 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'buy' ? 'bg-amber text-white' : 'text-charcoal hover:bg-surface'}`}
              >
                To Buy
              </button>
              <button 
                onClick={() => setActiveTab('rent')}
                className={`flex-1 py-3 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'rent' ? 'bg-amber text-white' : 'text-charcoal hover:bg-surface'}`}
              >
                To Rent
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="relative md:col-span-2">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-amber" size={18} />
                <input 
                  type="text" 
                  placeholder="Location or Postcode (e.g. Middleton, M24)" 
                  className="w-full pl-12 pr-4 py-4 bg-surface border-none text-sm focus:ring-2 focus:ring-amber outline-none font-medium" 
                />
              </div>
              <div className="relative">
                <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-amber" size={18} />
                <select className="w-full pl-12 pr-4 py-4 bg-surface border-none text-sm appearance-none outline-none font-medium">
                  <option>Property Type</option>
                  <option>Detached House</option>
                  <option>Semi-Detached</option>
                  <option>Terraced House</option>
                  <option>Flat / Apartment</option>
                  <option>Bungalow</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              <div className="relative">
                <BedDouble className="absolute left-4 top-1/2 -translate-y-1/2 text-amber" size={18} />
                <select className="w-full pl-12 pr-4 py-4 bg-surface border-none text-sm appearance-none outline-none font-medium">
                  <option>Bedrooms</option>
                  <option>1+ Bed</option>
                  <option>2+ Beds</option>
                  <option>3+ Beds</option>
                  <option>4+ Beds</option>
                  <option>5+ Beds</option>
                </select>
              </div>
              <div className="relative md:col-span-2 bg-surface px-6 flex flex-col justify-center">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-grey">Price Range</span>
                  <span className="text-[10px] font-bold text-amber">{formatPrice(priceRange.min)} - {formatPrice(priceRange.max)}</span>
                </div>
                <div className="relative h-6 flex items-center group">
                  {/* Min Range Slider */}
                  <input 
                    type="range"
                    min="0"
                    max="1000000"
                    step="10000"
                    value={priceRange.min}
                    onChange={(e) => {
                      const val = Math.min(parseInt(e.target.value), priceRange.max - 50000);
                      setPriceRange({ ...priceRange, min: val });
                    }}
                    className="absolute w-full h-1 bg-transparent rounded-lg appearance-none cursor-pointer accent-amber pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto z-30"
                  />
                  {/* Max Range Slider */}
                  <input 
                    type="range"
                    min="0"
                    max="1000000"
                    step="10000"
                    value={priceRange.max}
                    onChange={(e) => {
                      const val = Math.max(parseInt(e.target.value), priceRange.min + 50000);
                      setPriceRange({ ...priceRange, max: val });
                    }}
                    className="absolute w-full h-1 bg-slate-grey/20 rounded-lg appearance-none cursor-pointer accent-amber z-20"
                  />
                </div>
              </div>
              <div className="relative">
                <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-amber" size={18} />
                <select className="w-full pl-12 pr-4 py-4 bg-surface border-none text-sm appearance-none outline-none font-medium">
                  <option>Amenities</option>
                  <option>Parking / Garage</option>
                  <option>Garden / Patio</option>
                  <option>En-suite</option>
                  <option>Modern Kitchen</option>
                </select>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-charcoal text-white py-4 sm:col-span-2 lg:col-span-1 font-bold uppercase tracking-widest hover:bg-amber transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <Search size={18} /> Search
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Featured Properties (Window Display Style) --- */}
      <section id="sales" className="py-16 md:py-24 px-6 bg-surface relative overflow-hidden">
        <div className="bg-chevron absolute inset-0 opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeading 
            title="Featured Properties" 
            subtitle="Inspired by our high-street storefront, curated just for you."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProperties.map((prop, index) => (
              <PropertyCard 
                key={index} 
                image={prop.image}
                price={prop.price}
                address={prop.address}
                beds={prop.beds}
                baths={prop.baths}
                type={prop.type}
              />
            ))}
          </div>

          <div className="mt-16 text-center">
            <motion.button 
              whileHover={{ x: 10 }}
              className="inline-flex items-center gap-3 text-charcoal font-display font-extrabold text-lg group transition-all"
            >
              Browse All Properties <div className="w-12 h-12 rounded-full border-2 border-charcoal flex items-center justify-center group-hover:bg-amber group-hover:border-amber group-hover:text-white transition-all"><ArrowRight size={20} /></div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber/5 rounded-full blur-3xl" />
            <div className="relative z-10 space-y-6 text-center lg:text-left">
              <span className="text-amber font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs">Middleton's Finest</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl leading-tight sm:leading-[1.1]">The Local Agent You <br className="hidden sm:block" /> Can <span className="italic text-slate-grey">Actually</span> Trust.</h2>
              <p className="text-slate-grey text-base sm:text-lg">
                With decades of serving the Middleton and North Manchester communities, Adamsons Barton Kendal is more than just a real estate agency. We are your neighbors, your local market experts, and your guides through the U.K. property landscape.
              </p>
              <div className="grid grid-cols-2 gap-4 sm:gap-8 py-6 sm:py-8">
                <div>
                  <h4 className="text-amber text-3xl sm:text-4xl mb-1 italic">40+</h4>
                  <p className="text-charcoal font-bold uppercase text-[9px] sm:text-[10px] tracking-widest">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-amber text-3xl sm:text-4xl mb-1 italic">Thousands</h4>
                  <p className="text-charcoal font-bold uppercase text-[9px] sm:text-[10px] tracking-widest">Happy Clients</p>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-charcoal text-white px-10 py-4 hover:bg-amber transition-colors uppercase font-bold tracking-widest text-sm shadow-xl shadow-charcoal/10"
              >
                Our Heritage
              </motion.button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video lg:aspect-square order-1 lg:order-2"
          >
            <div className="absolute inset-0 bg-amber opacity-10 rotate-3 hidden lg:block" />
            <img 
              src="https://images.unsplash.com/photo-1560520444-5cf73a568c07?auto=format&fit=crop&q=80&w=1000" 
              className="absolute inset-0 w-full h-full object-cover shadow-2xl relative z-10 lg:grayscale lg:hover:grayscale-0 transition-all duration-700 rounded-sm lg:rounded-none" 
              alt="Middleton Office"
            />
          </motion.div>
        </div>
      </section>

      {/* --- Services/CTA Section --- */}
      <section id="lettings" className="bg-charcoal overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative group h-[400px] sm:h-[500px] overflow-hidden border-b md:border-b-0 md:border-r border-white/5"
          >
            <img src="https://images.unsplash.com/photo-1582408921715-18e7806365c1?auto=format&fit=crop&q=80&w=1000" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
            <div className="absolute inset-0 bg-charcoal/60 p-8 sm:p-16 flex flex-col justify-end">
              <span className="text-amber font-bold uppercase tracking-widest text-[10px] sm:text-xs mb-4">Residential Sales</span>
              <h3 className="text-white text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6">Selling your home?</h3>
              <p className="text-white/60 mb-6 sm:mb-8 max-w-md text-sm sm:text-base">Our multi-channel marketing approach ensures your property gets the attention it deserves from qualified buyers.</p>
              <motion.button 
                whileHover={{ x: 10 }}
                className="w-fit flex items-center gap-3 text-white font-bold uppercase tracking-widest text-xs sm:text-sm hover:text-amber transition-colors"
              >
                Free Valuation <ArrowRight size={20} className="text-amber" />
              </motion.button>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative group h-[400px] sm:h-[500px] overflow-hidden"
          >
            <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
            <div className="absolute inset-0 bg-amber/30 p-8 sm:p-16 flex flex-col justify-end backdrop-blur-sm">
              <span className="text-charcoal font-bold uppercase tracking-widest text-[10px] sm:text-xs mb-4">Expert Lettings</span>
              <h3 className="text-charcoal text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6">Looking to rent?</h3>
              <p className="text-charcoal/80 mb-6 sm:mb-8 max-w-md text-sm sm:text-base">Comprehensive management services for landlords and a smooth moving process for tenants in Middleton.</p>
              <motion.button 
                whileHover={{ x: 10 }}
                className="w-fit flex items-center gap-3 text-charcoal font-bold uppercase tracking-widest text-xs sm:text-sm hover:text-white transition-colors"
              >
                Available Rentals <ArrowRight size={20} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Google Reviews Section --- */}
      <section className="py-16 md:py-24 px-6 bg-white overflow-hidden border-t border-slate-grey/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 sm:mb-16 gap-8">
            <div className="text-center md:text-left">
              <span className="text-amber font-bold uppercase tracking-[0.3em] text-xs">Testimonials</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl mt-2">Trusted by Middleton</h2>
            </div>
            <div className="flex items-center gap-4 bg-surface p-4 px-6 border border-slate-grey/10 rounded-sm">
              <div className="flex flex-col">
                <span className="text-charcoal font-bold text-2xl">4.8 / 5</span>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-amber text-amber" />)}
                </div>
              </div>
              <div className="h-10 w-px bg-slate-grey/20 mx-2" />
              <div className="flex items-center gap-2">
                {/* SVG Google Logo */}
                <svg viewBox="0 0 24 24" className="w-8 h-8">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.11c-.22-.66-.35-1.36-.35-2.11s.13-1.45.35-2.11V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.83z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                </svg>
                <div className="flex flex-col leading-none">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-grey">Google</span>
                  <span className="text-[10px] text-slate-grey/60">120+ Reviews</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ReviewCard 
              name="Sarah Jenkins" 
              rating={5} 
              date="2 months ago"
              text="From start to finish, the Middleton team were exceptional. They managed the sale of our property with complete professionalism and kept us updated at every single turn. Couldn't recommend them more." 
            />
            <ReviewCard 
              name="David Thomson" 
              rating={5} 
              date="3 weeks ago"
              text="A first-class estate agency. They have deep local knowledge of Middleton and the surrounding areas. The valuations were spot on and they found the perfect buyer within 10 days of listing." 
            />
            <ReviewCard 
              name="Emma Louise" 
              rating={5} 
              date="4 months ago"
              text="I've been renting through ABK for over two years now and they have been nothing but brilliant. Any maintenance issue is dealt with immediately. Truly local experts." 
            />
          </div>

          <div className="mt-16 text-center">
            <a 
              href="https://maps.app.goo.gl/NVJu4xxEwYiojKFZ6" 
              target="_blank" 
              rel="no-referrer"
              className="inline-flex items-center gap-2 text-slate-grey hover:text-amber transition-colors font-bold uppercase tracking-widest text-[10px]"
            >
              Read more reviews on Google <ChevronRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* --- CTA Wide --- */}
      <section id="valuation" className="py-24 bg-surface text-center px-6 border-b border-slate-grey/10">
        <div className="max-w-4xl mx-auto">
          <SectionHeading 
            title="Book Your Consultation" 
            subtitle="Take the first step towards your new home today. Professional advice, no obligation."
          />
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-amber text-white px-12 py-5 font-bold uppercase tracking-widest text-lg hover:bg-charcoal transition-all shadow-xl shadow-amber/20"
            >
              Request a Valuation
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white border-2 border-charcoal text-charcoal px-12 py-5 font-bold uppercase tracking-widest text-lg hover:bg-charcoal hover:text-white transition-all"
            >
              Contact Office
            </motion.button>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer id="contact" className="bg-charcoal pt-24 pb-12 px-6 text-white overflow-hidden relative">
        <div className="bg-chevron absolute inset-0 opacity-5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="space-y-8">
              <Logo light />
              <p className="text-white/40 font-sans leading-relaxed">
                Middleton's longest established independent real estate agency, providing professional property services for over 40 years.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber transition-colors">
                  <Twitter size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xl mb-8 border-b border-white/10 pb-4">Contact Info</h4>
              <ul className="space-y-6 text-white/60">
                <li className="flex gap-4">
                  <MapPin className="shrink-0 text-amber" />
                  <span>111 Manchester Old Road, <br />Middleton, Manchester, M24 4DY</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="text-amber" />
                  <span>0161 643 9617</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail className="text-amber" />
                  <span>middleton@abkendal.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl mb-8 border-b border-white/10 pb-4">Opening Hours</h4>
              <ul className="space-y-4 text-white/60">
                <li className="flex justify-between"><span>Mon - Thu</span> <span className="text-white">9:00 - 17:30</span></li>
                <li className="flex justify-between"><span>Friday</span> <span className="text-white">9:00 - 17:00</span></li>
                <li className="flex justify-between"><span>Saturday</span> <span className="text-white">9:00 - 13:00</span></li>
                <li className="flex justify-between"><span>Sunday</span> <span className="text-white italic">Closed</span></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg md:text-xl mb-6 md:mb-8 border-b border-white/10 pb-4">Location</h4>
              <div className="h-40 md:h-48 w-full grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all rounded-sm overflow-hidden border border-white/10">
                {/* Mock Map Overlay */}
                <div className="w-full h-full bg-slate-grey/20 flex items-center justify-center flex-col gap-2 cursor-pointer group">
                  <MapPin size={32} className="text-amber group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-white/60">Find us on Maps</span>
                </div>
              </div>
              <a 
                href="https://maps.app.goo.gl/NVJu4xxEwYiojKFZ6" 
                target="_blank" 
                rel="no-referrer"
                className="block text-center py-3 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors uppercase font-bold tracking-widest text-[9px] sm:text-[10px]"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 gap-6">
            <p className="text-center md:text-left">&copy; 2024 Adamsons Barton Kendal. All Rights Reserved.</p>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              <a href="#" className="hover:text-amber transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-amber transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
