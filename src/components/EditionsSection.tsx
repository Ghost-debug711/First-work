import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EDITIONS_DATA } from '../data';
import { Edition } from '../types';
import { ShoppingBag, X, Check, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

interface CartItem {
  edition: Edition;
  frameOption: string;
  sizeOption: string;
  price: number;
}

export default function EditionsSection() {
  const [selectedEdition, setSelectedEdition] = useState<Edition | null>(null);
  const [frame, setFrame] = useState('Unframed');
  const [size, setSize] = useState('Standard (400x500mm)');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'success'>('cart');
  
  // Checkout Form State
  const [shippingName, setShippingName] = useState('');
  const [shippingEmail, setShippingEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingZip, setShippingZip] = useState('');
  const [receiptNumber, setReceiptNumber] = useState('');

  const framePrices: Record<string, number> = {
    'Unframed': 0,
    'Solid Oak Custom Frame': 150,
    'Solid Walnut Custom Frame': 180,
    'Matte Black Aluminum Frame': 140
  };

  const sizeModifiers: Record<string, number> = {
    'Standard (400x500mm)': 0,
    'Museum Oversized (600x800mm)': 120
  };

  const calculateItemPrice = (edition: Edition, selectedFrame: string, selectedSize: string) => {
    if (edition.type === 'Book') return edition.price;
    const base = edition.price;
    const frameCost = framePrices[selectedFrame] || 0;
    const sizeCost = sizeModifiers[selectedSize] || 0;
    return base + frameCost + sizeCost;
  };

  const handleAddToCart = (edition: Edition) => {
    const finalPrice = calculateItemPrice(edition, frame, size);
    const item: CartItem = {
      edition,
      frameOption: edition.type === 'Print' ? frame : 'N/A',
      sizeOption: edition.type === 'Print' ? size : 'N/A',
      price: finalPrice
    };
    
    setCart([...cart, item]);
    setIsCartOpen(true);
    setCheckoutStep('cart');
    
    // Reset configuration defaults
    setFrame('Unframed');
    setSize('Standard (400x500mm)');
    setSelectedEdition(null);
  };

  const handleRemoveItem = (index: number) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !shippingEmail || !shippingAddress) return;

    // Generate random luxury tracking/receipt number
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setReceiptNumber(`C_OBA-R-${randomNum}`);
    setCheckoutStep('success');
    setCart([]); // Clear cart after success
  };

  const scrollToCatalogue = () => {
    const element = document.getElementById('print-shop-catalogue');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="editions-section" className="bg-paper text-ink min-h-screen py-24 md:py-32 px-6 md:px-20 border-b border-linen selection:bg-linen">
      <div className="max-w-[1320px] mx-auto">
        
        {/* =========================================================================
            PART 1: EDITORIAL SHOWCASE ("COLLECTED") 
            ========================================================================= */}
        <div className="space-y-24 md:space-y-32">
          
          {/* Header Block & Title */}
          <div className="max-w-4xl space-y-4">
            <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold uppercase block">
              COLLECTED
            </span>
            <h1 className="font-serif text-editorial-title font-normal tracking-tight text-ink text-balance">
              Some memories belong on your walls, not your phone.
            </h1>
          </div>

          {/* Main Hero Visual: Framed portrait in living room environment */}
          <div className="w-full aspect-[16/10] md:aspect-[16/8] overflow-hidden bg-linen border border-linen relative group">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80"
              alt="Living room featuring a large framed photographic portrait hanging elegantly over a modern sofa"
              className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-[1.01] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Curated Mid-Page Quote */}
          <div className="text-center max-w-2xl mx-auto py-12">
            <p className="font-serif text-editorial-lede font-light italic text-ink/80">
              "Long after the flowers fade... the photographs remain. Not inside a folder. But inside the home."
            </p>
          </div>

          {/* Feature 1: Close Up Frame Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Medium portrait-oriented wooden frame focus */}
            <div className="md:col-span-7 flex flex-col items-center">
              <div className="w-full max-w-lg aspect-[3/4] overflow-hidden bg-linen border border-linen relative group">
                <img
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
                  alt="Detailed close up shot of a solid wood gallery frame moulding on concrete wall"
                  className="w-full h-full object-cover filter brightness-[0.97] group-hover:scale-[1.01] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-sans text-editorial-caption text-gray-600 font-light mt-4 tracking-wider uppercase text-center">
                Museum-quality frames designed to become part of your home.
              </p>
            </div>

            {/* Accompanying Spacer or text? */}
            <div className="md:col-span-5 space-y-6 md:pr-12">
              <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                Architectural Tangibility
              </h3>
              <p className="font-sans text-editorial-body text-ink/75">
                Our bespoke custom framing service pairs limited edition photography studies with raw, heavy timber structures. Selected for durability, grains, and environmental resonance.
              </p>
            </div>
          </div>

          {/* Feature 2: Double-Column Details (Fine Paper & Hardcover book) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
            
            {/* Column A: Fine Paper detail */}
            <div className="space-y-4">
              <p className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold uppercase">
                Printed with the same care used to create them.
              </p>
              <div className="w-full aspect-square overflow-hidden bg-linen border border-linen relative group">
                <img
                  src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80"
                  alt="Extreme close up of heavy organic fine art print paper fibers"
                  className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-[1.01] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-sans text-editorial-caption text-ink/70 font-light pt-2 max-w-md">
                All physical editions are hand-developed using raw carbon pigments on heavy 308gsm Hahnemühle pure cotton rag. Deep, velvet-like density made to outlast centuries.
              </p>
            </div>

            {/* Column B: Hardcover book detail */}
            <div className="space-y-4 md:mt-16">
              <div className="w-full aspect-square overflow-hidden bg-linen border border-linen relative group">
                <img
                  src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80"
                  alt="A physical linen hardcover album volume lying open under shadow-blinds light"
                  className="w-full h-full object-cover filter brightness-[0.96] group-hover:scale-[1.01] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold uppercase pt-2">
                Because some stories deserve more than scrolling.
              </p>
              <p className="font-sans text-editorial-caption text-ink/70 font-light max-w-md">
                Our strictly bounded Monograph Volume I captures the humid textures and coastal stories of West Africa in a tactile linen case. Custom built to live on coffee tables and shelves.
              </p>
            </div>

          </div>

          {/* Feature 3: Wide horizontal living room gallery shot */}
          <div className="space-y-4">
            <div className="w-full aspect-[16/9] md:aspect-[16/7] overflow-hidden bg-linen border border-linen relative group">
              <img
                src="https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=1600&q=80"
                alt="A spacious living room featuring framed photography series hanging on gallery walls"
                className="w-full h-full object-cover filter brightness-[0.97] group-hover:scale-[1.01] transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold uppercase text-center pt-2">
              YOUR STORY, LIVED WITH EVERY DAY.
            </p>
          </div>

          {/* Certificate of Authenticity Letterpress card mockup */}
          <div className="border border-linen p-8 md:p-16 bg-linen/10 flex justify-center items-center">
            <div className="w-full max-w-[600px] bg-white border border-linen/60 p-8 md:p-12 shadow-xs relative">
              {/* Decorative interior border */}
              <div className="absolute top-2 left-2 right-2 bottom-2 border border-linen/30 pointer-events-none" />
              
              {/* Header */}
              <div className="flex justify-between items-baseline border-b border-linen/60 pb-6 mb-8 relative z-10">
                <h4 className="font-serif text-editorial-subtitle font-normal text-ink tracking-tight italic">
                  Certificate of Authenticity
                </h4>
                <span className="font-grotesk text-editorial-label tracking-[0.15em] font-bold text-gray-600">
                  C_OBA ARCHIVE
                </span>
              </div>

              {/* Grid fields */}
              <div className="space-y-6 text-left relative z-10">
                
                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-8 border-b border-linen/30 pb-4">
                  <div>
                    <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold block mb-1">MEMORY NO.</span>
                    <span className="font-mono text-editorial-label text-ink tracking-wide">C-0204</span>
                  </div>
                  <div>
                    <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold block mb-1">PHOTOGRAPHED</span>
                    <span className="font-mono text-editorial-label text-ink tracking-wide">Lagos, 2024</span>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-8 border-b border-linen/30 pb-4">
                  <div>
                    <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold block mb-1">PRINTED</span>
                    <span className="font-mono text-editorial-label text-ink tracking-wide">Giclée Fine Art</span>
                  </div>
                  <div>
                    <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold block mb-1">FRAMED</span>
                    <span className="font-mono text-editorial-label text-ink tracking-wide">Oak / Museum Glass</span>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-2 gap-8 items-end">
                  <div>
                    <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold block mb-1">ARCHIVED</span>
                    <span className="font-mono text-editorial-label text-ink tracking-wide">Digital Repository B.</span>
                  </div>
                  <div className="text-right">
                    <span className="font-grotesk text-editorial-label tracking-[0.15em] text-gray-600 font-bold block mb-1 text-left md:text-right">SIGNED BY C_OBA</span>
                    <span className="font-serif text-editorial-lede italic text-brass font-light tracking-wide inline-block pt-1 lowercase">
                      c_oba studio
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Bottom Callout & Action Link */}
          <div className="text-center space-y-10 pt-12">
            <h2 className="font-serif text-editorial-subtitle font-normal text-ink max-w-3xl mx-auto italic">
              "One day, these photographs will become someone else's history."
            </h2>
            
            {/* Elegant vertical separator */}
            <div className="w-px h-16 bg-linen mx-auto" />

            <button
              id="preserve-story-scroll-btn"
              onClick={scrollToCatalogue}
              className="group inline-flex items-center space-x-3 font-grotesk text-editorial-label tracking-[0.15em] font-bold text-ink hover:text-brass transition-colors uppercase cursor-pointer py-3 border-b border-transparent hover:border-brass pb-1 focus:outline-hidden"
            >
              <span>PRESERVE YOUR STORY</span>
              <span className="text-brass group-hover:translate-y-1 transition-transform duration-300">↳</span>
            </button>
          </div>

        </div>

        {/* =========================================================================
            PART 2: ACQUISITION CATALOGUE & SHOPPING MECHANICS
            ========================================================================= */}
        <div id="print-shop-catalogue" className="mt-48 pt-24 border-t border-linen space-y-16">
          
          {/* Section Catalogue Header */}
          <div className="border-b border-linen pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="font-grotesk text-editorial-label tracking-[0.15em] text-brass font-bold uppercase mb-3">
                PRINT SALES & MONOGRAPHS
              </p>
              <h2 className="font-serif text-editorial-subtitle font-normal tracking-tight text-ink">
                Fine Art Editions
              </h2>
              <p className="font-sans text-editorial-body text-ink/70 mt-2 max-w-xl">
                Strictly limited monograph volumes and custom framed silver halide prints on museum-quality cotton stock.
              </p>
            </div>

            {/* Cart Button */}
            <button
              id="view-cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="group flex items-center space-x-3 border border-linen hover:border-ink py-2.5 px-6 font-grotesk text-editorial-label tracking-widest font-bold uppercase transition-colors duration-300 cursor-pointer focus:outline-hidden"
            >
              <ShoppingBag size={14} className="text-gray-500 group-hover:text-ink transition-colors" />
              <span>BAG ({cart.length})</span>
              {cart.length > 0 && (
                <span className="w-2 h-2 bg-brass rounded-full animate-pulse" />
              )}
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {EDITIONS_DATA.map((edition) => (
              <div
                key={edition.id}
                id={`edition-card-${edition.id}`}
                className="border border-linen p-6 bg-paper flex flex-col space-y-6 hover:border-ink transition-colors duration-500"
              >
                {/* Product Image */}
                <div className="aspect-[1/1] overflow-hidden bg-linen border border-linen relative select-none">
                  <img
                    src={edition.image}
                    alt={edition.title}
                    className="w-full h-full object-cover filter brightness-[0.98]"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-paper/95 text-ink font-grotesk text-editorial-label tracking-[0.15em] font-semibold px-2 py-1 uppercase border border-linen">
                    {edition.limitedEdition}
                  </span>
                </div>

                {/* Product Info */}
                <div className="space-y-2 flex-grow">
                  <p className="font-grotesk text-editorial-label tracking-widest text-brass font-bold uppercase">
                    {edition.type.toUpperCase()} SERIES
                  </p>
                  <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                    {edition.title}
                  </h3>
                  <p className="font-sans text-editorial-caption text-ink/75 font-light">
                    {edition.description}
                  </p>
                  <p className="font-grotesk text-editorial-caption font-semibold text-ink pt-2">
                    USD ${edition.price}.00
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-4">
                  {edition.type === 'Print' ? (
                    <button
                      id={`configure-print-${edition.id}`}
                      onClick={() => {
                        setSelectedEdition(edition);
                        setFrame('Unframed');
                        setSize('Standard (400x500mm)');
                      }}
                      className="w-full bg-transparent text-ink border border-linen hover:border-ink text-editorial-label font-grotesk tracking-widest uppercase font-bold py-3.5 px-6 transition-all duration-300 cursor-pointer"
                    >
                      CONFIGURE SPECIFICATIONS
                    </button>
                  ) : (
                    <button
                      id={`add-book-${edition.id}`}
                      onClick={() => handleAddToCart(edition)}
                      className="w-full bg-ink text-paper text-editorial-label font-grotesk tracking-widest uppercase font-bold py-3.5 px-6 hover:bg-brass transition-all duration-300 cursor-pointer"
                    >
                      ADD VOLUME TO BAG
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Dynamic Configurator Overlay (Prints, zero rounded corners, 1px lines) */}
        <AnimatePresence>
          {selectedEdition && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6 backdrop-blur-xs">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-paper border border-linen w-full max-w-4xl max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 relative"
              >
                {/* Close Button */}
                <button
                  id="close-config-btn"
                  onClick={() => setSelectedEdition(null)}
                  className="absolute top-4 right-4 p-2 hover:text-brass text-gray-400 transition-colors z-10 cursor-pointer"
                >
                  <X size={18} />
                </button>

                {/* Left: Interactive Preview */}
                <div className="p-8 border-b md:border-b-0 md:border-r border-linen flex flex-col justify-center items-center bg-linen/20 space-y-6">
                  <div className={`aspect-square w-full max-w-[280px] bg-linen transition-all duration-500 relative flex items-center justify-center ${
                    frame === 'Solid Oak Custom Frame' ? 'border-[14px] border-[#D8BC8E] shadow-xl' :
                    frame === 'Solid Walnut Custom Frame' ? 'border-[14px] border-[#4A3B32] shadow-xl' :
                    frame === 'Matte Black Aluminum Frame' ? 'border-[10px] border-[#1A1A1A] shadow-xl' : 'border border-linen'
                  }`}>
                    <img
                      src={selectedEdition.image}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="text-center">
                    <p className="font-grotesk text-editorial-label tracking-widest text-gray-500 uppercase font-semibold">
                      PREVIEW SCHEMATIC
                    </p>
                    <p className="font-sans text-editorial-caption text-gray-600 mt-1 italic">
                      Frame selection adds 100% solid timber moulding and acid-free gallery mount.
                    </p>
                  </div>
                </div>

                {/* Right: Custom Options selection */}
                <div className="p-8 flex flex-col justify-between space-y-8">
                  <div className="space-y-6">
                    <div>
                      <p className="font-grotesk text-editorial-label tracking-widest text-brass font-bold uppercase">
                        FRAMING CONFIGURATOR
                      </p>
                      <h3 className="font-serif text-editorial-subtitle font-normal text-ink mt-1">
                        {selectedEdition.title}
                      </h3>
                    </div>

                    {/* Framing Timbers */}
                    <div className="space-y-3">
                      <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                        TIMBER MOULDING
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {Object.keys(framePrices).map((option) => (
                          <button
                            key={option}
                            onClick={() => setFrame(option)}
                            className={`flex justify-between items-center text-left py-2.5 px-4 border text-editorial-label font-grotesk tracking-wide cursor-pointer transition-colors ${
                              frame === option
                                ? 'border-ink bg-ink text-paper'
                                : 'border-linen text-ink hover:border-ink bg-transparent'
                            }`}
                          >
                            <span>{option.toUpperCase()}</span>
                            <span className={frame === option ? 'text-brass' : 'text-gray-400'}>
                              {framePrices[option] === 0 ? 'INCLUDED' : `+$${framePrices[option]}.00`}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Dimensions & Sizing */}
                    <div className="space-y-3">
                      <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                        EXPOSURE SIZE
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {Object.keys(sizeModifiers).map((option) => (
                          <button
                            key={option}
                            onClick={() => setSize(option)}
                            className={`flex justify-between items-center text-left py-2.5 px-4 border text-editorial-label font-grotesk tracking-wide cursor-pointer transition-colors ${
                              size === option
                                ? 'border-ink bg-ink text-paper'
                                : 'border-linen text-ink hover:border-ink bg-transparent'
                            }`}
                          >
                            <span>{option.toUpperCase()}</span>
                            <span className={size === option ? 'text-brass' : 'text-gray-400'}>
                              {sizeModifiers[option] === 0 ? 'BASE SIZE' : `+$${sizeModifiers[option]}.00`}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Summary & Bag Actions */}
                  <div className="pt-6 border-t border-linen space-y-4">
                    <div className="flex justify-between items-baseline">
                      <span className="font-grotesk text-editorial-label tracking-wider text-gray-600 uppercase font-bold">TOTAL PRICE</span>
                      <span className="font-serif text-editorial-subtitle font-light text-ink">
                        USD ${calculateItemPrice(selectedEdition, frame, size)}.00
                      </span>
                    </div>

                    <button
                      id="confirm-config-btn"
                      onClick={() => handleAddToCart(selectedEdition)}
                      className="w-full bg-ink text-paper text-editorial-label font-grotesk tracking-widest uppercase font-bold py-4 px-6 hover:bg-brass transition-all duration-300 cursor-pointer"
                    >
                      COMMIT SPECIFICATIONS & ADD
                    </button>
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Checkout Slide-out Drawer */}
        <AnimatePresence>
          {isCartOpen && (
            <div className="fixed inset-0 bg-black/60 z-50 flex justify-end">
              
              {/* Back Drop Close */}
              <div className="absolute inset-0 -z-10" onClick={() => setIsCartOpen(false)} />

              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.4 }}
                className="bg-paper border-l border-linen w-full max-w-lg h-full flex flex-col justify-between overflow-hidden relative"
              >
                
                {/* Drawer Header */}
                <div className="p-8 border-b border-linen flex justify-between items-center bg-linen/10">
                  <div className="flex items-center space-x-3">
                    <ShoppingBag size={18} className="text-brass" />
                    <h3 className="font-serif text-editorial-subtitle font-normal text-ink">
                      Selected Acquisitions
                    </h3>
                  </div>
                  <button
                    id="close-cart-drawer-btn"
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 hover:text-brass text-gray-400 transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Main Content Areas */}
                <div className="flex-grow overflow-y-auto p-8 space-y-8">
                  {checkoutStep === 'cart' && (
                    <div className="space-y-6">
                      {cart.length > 0 ? (
                        <>
                          <div className="divide-y divide-linen">
                            {cart.map((item, index) => (
                              <div key={index} className="py-4 first:pt-0 last:pb-0 flex space-x-4 items-start">
                                <img
                                  src={item.edition.image}
                                  alt="Thumb"
                                  className="w-16 h-16 object-cover border border-linen bg-linen"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="flex-grow space-y-1">
                                  <h4 className="font-serif text-editorial-caption font-normal text-ink">{item.edition.title}</h4>
                                  <p className="font-grotesk text-editorial-label text-gray-500 tracking-wider uppercase font-bold">
                                    FRAME: {item.frameOption} • SIZE: {item.sizeOption}
                                  </p>
                                  <p className="font-grotesk text-editorial-label text-brass font-bold">USD ${item.price}.00</p>
                                </div>
                                <button
                                  onClick={() => handleRemoveItem(index)}
                                  className="text-gray-600 hover:text-ink text-editorial-label font-grotesk font-semibold uppercase tracking-widest cursor-pointer py-1"
                                >
                                  REMOVE
                                </button>
                              </div>
                            ))}
                          </div>

                          <div className="bg-linen/25 p-4 space-y-2 border border-linen">
                            <div className="flex justify-between text-editorial-label font-grotesk font-bold uppercase text-gray-500">
                              <span>SUBTOTAL</span>
                              <span>USD ${cartTotal}.00</span>
                            </div>
                            <div className="flex justify-between text-editorial-label font-grotesk font-bold uppercase text-gray-500">
                              <span>SHIPPING (EXPRESS COURIER)</span>
                              <span className="text-brass">COMPLIMENTARY</span>
                            </div>
                            <hr className="border-linen my-2" />
                            <div className="flex justify-between text-editorial-caption font-grotesk font-bold uppercase text-ink">
                              <span>TOTAL</span>
                              <span>USD ${cartTotal}.00</span>
                            </div>
                          </div>

                          <button
                            id="proceed-checkout-btn"
                            onClick={() => setCheckoutStep('details')}
                            className="w-full bg-ink text-paper text-editorial-label font-grotesk tracking-widest uppercase font-bold py-4 px-6 hover:bg-brass transition-all duration-300 cursor-pointer"
                          >
                            PROCEED TO SECURE CHECKOUT
                          </button>
                        </>
                      ) : (
                        <div className="text-center py-20">
                          <ShoppingBag className="mx-auto text-linen mb-4" size={40} />
                          <p className="font-grotesk text-editorial-label tracking-wider text-gray-500 uppercase">
                            Your acquisition bag is empty.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {checkoutStep === 'details' && (
                    <form onSubmit={handlePlaceOrder} className="space-y-6">
                      <div className="border-b border-linen pb-2">
                        <h4 className="font-grotesk text-editorial-label tracking-widest font-bold text-ink uppercase">
                          SHIPPING & DELIVERY DISPATCH
                        </h4>
                        <p className="font-sans text-editorial-caption text-gray-500 italic mt-0.5">
                          All fine art prints are custom built to order and shipped in thick wooden crates.
                        </p>
                      </div>

                      {/* Shipping Details */}
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                            FULL NAME
                          </label>
                          <input
                            id="checkout-name"
                            type="text"
                            required
                            placeholder="E.G. MARCUS VANCE"
                            value={shippingName}
                            onChange={(e) => setShippingName(e.target.value)}
                            className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-1.5 outline-hidden"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                            EMAIL ADDRESS
                          </label>
                          <input
                            id="checkout-email"
                            type="email"
                            required
                            placeholder="E.G. MARCUS@GALLERYVANCE.COM"
                            value={shippingEmail}
                            onChange={(e) => setShippingEmail(e.target.value)}
                            className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-1.5 outline-hidden"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                            DELIVERY ADDRESS
                          </label>
                          <input
                            id="checkout-address"
                            type="text"
                            required
                            placeholder="STREET AND HOUSE NUMBER"
                            value={shippingAddress}
                            onChange={(e) => setShippingAddress(e.target.value)}
                            className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-1.5 outline-hidden"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                              CITY
                            </label>
                            <input
                              id="checkout-city"
                              type="text"
                              required
                              placeholder="LONDON"
                              value={shippingCity}
                              onChange={(e) => setShippingCity(e.target.value)}
                              className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-1.5 outline-hidden"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="font-grotesk text-editorial-label tracking-widest font-bold text-gray-500 uppercase block">
                              ZIP CODE
                            </label>
                            <input
                              id="checkout-zip"
                              type="text"
                              required
                              placeholder="EC1A 1BB"
                              value={shippingZip}
                              onChange={(e) => setShippingZip(e.target.value)}
                              className="w-full bg-transparent border-b border-linen focus:border-ink font-sans text-editorial-body py-1.5 outline-hidden"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-linen pt-4 space-y-3">
                        <div className="flex items-center space-x-2 text-gray-500">
                          <Truck size={14} className="text-brass" />
                          <span className="font-grotesk text-editorial-label tracking-widest font-bold uppercase">FREE WHITE GLOVE SHIPPING</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-500">
                          <ShieldCheck size={14} className="text-brass" />
                          <span className="font-grotesk text-editorial-label tracking-widest font-bold uppercase">100% TRANSIT GUARANTEE</span>
                        </div>
                      </div>

                      <button
                        id="submit-checkout-btn"
                        type="submit"
                        className="w-full bg-ink text-paper text-editorial-label font-grotesk tracking-widest uppercase font-bold py-4 px-6 hover:bg-brass transition-all duration-300 cursor-pointer mt-4"
                      >
                        CONFIRM RESERVATION & PLACE ORDER
                      </button>
                    </form>
                  )}

                  {checkoutStep === 'success' && (
                    <div className="space-y-6 text-center py-12">
                      <div className="w-16 h-16 bg-linen text-brass mx-auto flex items-center justify-center border border-linen">
                        <Check size={28} />
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-serif text-editorial-subtitle font-normal text-ink">Acquisition Confirmed</h4>
                        <p className="font-grotesk text-editorial-label text-brass font-bold uppercase tracking-widest">
                          {receiptNumber}
                        </p>
                      </div>

                      <p className="font-sans text-editorial-caption text-ink/75 font-light">
                        Thank you for your trust, <strong className="font-semibold">{shippingName}</strong>. We have dispatched your specifications to our Munich laboratory. A courier coordinator will contact you at <strong className="font-semibold">{shippingEmail}</strong> shortly to discuss delivery crate dimensions.
                      </p>

                      <hr className="border-linen my-4" />

                      <button
                        id="complete-checkout-btn"
                        onClick={() => {
                          setIsCartOpen(false);
                          setCheckoutStep('cart');
                          setShippingName('');
                          setShippingEmail('');
                          setShippingAddress('');
                          setShippingCity('');
                          setShippingZip('');
                        }}
                        className="w-full bg-transparent text-ink border border-linen hover:border-ink text-editorial-label font-grotesk tracking-widest uppercase font-bold py-3.5 px-6 transition-all duration-300 cursor-pointer"
                      >
                        CLOSE SECURE DESPATCH
                      </button>
                    </div>
                  )}
                </div>

                {/* Drawer Footer */}
                {checkoutStep !== 'success' && (
                  <div className="p-6 border-t border-linen bg-linen/10 text-center">
                    <p className="font-grotesk text-editorial-label tracking-widest text-gray-500 uppercase font-semibold">
                      C_OBA ARCHIVAL SALES SECURE CHECKOUT
                    </p>
                  </div>
                )}

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
