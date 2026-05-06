import React, { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { NativeButton } from './components/NativeButton';
import { Reveal } from './components/Reveal';
import { ArrowRight, ChevronDown, Compass, Users, CheckCircle, Instagram, Facebook, Twitter, Mail, Phone, MapPin, Linkedin, Menu, X, ArrowLeft } from 'lucide-react';
import bgImage from '../imports/image-1.png'; // Background Texture
import heroImage from '../imports/ChatGPT_Image_May_6__2026__05_59_15_AM-1.png'; // Hero Graphic
import logoImage from '../imports/a0480368-534d-42ec-ad3d-4de85640aa2a-2.png'; // Brand Logo
import familyTravelIntroImage from '../imports/ChatGPT_Image_May_6__2026__06_44_21_AM.png'; // Intro Value Graphic
import aboutFamilyImage from '../imports/ChatGPT_Image_May_6__2026__07_13_05_AM_-_06-05-2026_07-13-52.png'; // About Family Graphic
import planningProcessImage from '../imports/edited-photo.png'; // How It Works Graphic
import ctaBackgroundImage from '../imports/ChatGPT_Image_May_6__2026__02_52_00_PM.png'; // CTA Background

const WhatsAppIcon = () => (
  <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.031 0C5.385 0 0 5.386 0 12.031c0 2.124.553 4.195 1.602 6.015L.198 23.475l5.56-1.46c1.765.952 3.766 1.455 5.823 1.455 6.645 0 12.03-5.386 12.03-12.03 0-6.646-5.385-12.03-12.031-12.03zm6.657 17.292c-.31.865-1.782 1.603-2.52 1.716-.62.095-1.405.15-4.135-.985-3.498-1.453-5.753-5.02-5.927-5.253-.173-.232-1.413-1.884-1.413-3.593 0-1.71.888-2.553 1.2-2.887.31-.334.675-.418.898-.418.223 0 .445 0 .633.01.21.01.492-.08.77.587.293.705.998 2.435 1.087 2.61.088.175.148.38.03.603-.118.222-.178.355-.355.565-.178.21-.37.45-.538.625-.188.197-.388.415-.178.775.21.36.936 1.546 2.012 2.505 1.385 1.233 2.54 1.615 2.898 1.77.358.155.568.128.78-.118.21-.245.91-1.06 1.155-1.425.245-.365.49-.305.82-.18.33.125 2.09.985 2.447 1.165.357.18.597.265.684.415.087.15.087.865-.223 1.73z"/>
  </svg>
);

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 360 + 24, behavior: 'smooth' });
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -(360 + 24), behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="min-h-screen font-sans text-[#1A1A1A] overflow-x-hidden relative"
      style={{ 
        backgroundImage: `url(${bgImage})`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center', 
        backgroundRepeat: 'no-repeat',
        fontFamily: "'Satoshi', sans-serif"
      }}
    >
      {/* Optional overlay if text needs better contrast */}
      <div className="absolute inset-0 bg-white/40 pointer-events-none"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <header className="max-w-[1280px] mx-auto px-6 py-6 flex items-center justify-between relative z-50">
          {/* Logo Approximation */}
          <div className="flex flex-col items-center cursor-pointer relative z-50">
            <img src={logoImage} alt="Whistle While You Wander Travel Co." className="w-16 md:w-24 h-auto" />
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-[#333333] hover:text-[#b99052] transition-colors relative z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 font-medium text-[15px]">
            <a href="#" className="text-[#b99052] font-semibold py-4">Home</a>
            
            {/* Dropdown Menu */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 text-[#333333] hover:text-[#b99052] transition-colors py-4 font-medium cursor-pointer text-[15px]">
                Destinations
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#b99052] transition-colors" />
              </button>
              
              {/* Dropdown Content */}
              <div className="absolute top-[100%] left-0 w-[220px] bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden translate-y-2 group-hover:translate-y-0">
                <div className="flex flex-col py-2">
                  <a href="#" className="px-5 py-2.5 text-[#4A4A4A] hover:text-[#1a5b6e] hover:bg-gray-50 transition-colors">Disney Vacations</a>
                  <a href="#" className="px-5 py-2.5 text-[#4A4A4A] hover:text-[#1a5b6e] hover:bg-gray-50 transition-colors">Family Trips</a>
                  <a href="#" className="px-5 py-2.5 text-[#4A4A4A] hover:text-[#1a5b6e] hover:bg-gray-50 transition-colors">Road Trips from Texas</a>
                  <a href="#" className="px-5 py-2.5 text-[#4A4A4A] hover:text-[#1a5b6e] hover:bg-gray-50 transition-colors">Other Destinations</a>
                </div>
              </div>
            </div>

            <a href="#" className="text-[#333333] hover:text-[#b99052] transition-colors py-4">About Us</a>
            <a href="#" className="text-[#333333] hover:text-[#b99052] transition-colors py-4">Contact Us</a>
          </nav>
          
          {/* Desktop Action Button */}
          <div className="hidden lg:block">
            <NativeButton glow wrapperClassName="hidden sm:block" className="hidden sm:flex items-center gap-2 bg-[#1a5b6e] text-white px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wide hover:bg-[#134e5e] transition-all shadow-md">
              START PLANNING
            </NativeButton>
          </div>

          {/* Mobile Navigation Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 w-full h-[100dvh] bg-white shadow-xl lg:hidden z-40 px-6 pt-28 pb-8 flex flex-col gap-4 border-b border-gray-100 overflow-y-auto"
              >
                <a href="#" className="text-[#b99052] font-semibold text-lg py-2 border-b border-gray-50">Home</a>
                <div className="flex flex-col gap-2 py-2 border-b border-gray-50">
                  <span className="text-[#333333] font-medium text-lg">Destinations</span>
                  <div className="flex flex-col pl-4 gap-3 mt-2">
                    <a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e]">Disney Vacations</a>
                    <a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e]">Family Trips</a>
                    <a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e]">Road Trips from Texas</a>
                    <a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e]">Other Destinations</a>
                  </div>
                </div>
                <a href="#" className="text-[#333333] font-medium text-lg py-2 border-b border-gray-50 hover:text-[#b99052]">About Us</a>
                <a href="#" className="text-[#333333] font-medium text-lg py-2 border-b border-gray-50 hover:text-[#b99052]">Contact Us</a>
                
                <NativeButton glow className="w-full flex items-center justify-center gap-2 bg-[#1a5b6e] text-white px-6 py-4 rounded-full font-bold text-sm uppercase tracking-wide mt-4">
                  START PLANNING
                </NativeButton>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

      {/* Hero Section */}
      <main className="max-w-[1280px] mx-auto px-6 py-10 lg:py-20 flex flex-col lg:flex-row items-center relative">
        {/* Left Content */}
        <Reveal delay={0.1} direction="up" className="lg:w-[48%] z-10 xl:pr-4">
          <div className="flex flex-col gap-7">
            <h1 
              className="text-[40px] leading-[1.15] sm:text-5xl lg:text-[46px] xl:text-[50px] font-extrabold text-[#0A0A0A] tracking-tight max-w-[800px]"
              style={{ fontFamily: "'Satoshi', sans-serif" }}
            >
              Personalized vacations for families who want to travel to feel easy
            </h1>
            
            <p className="text-[#4A4A4A] font-medium text-lg mt-2 max-w-[500px]">
              From Disney vacations and family getaways to Texas road trips and custom destinations, we help make planning simple, personal, and stress-free.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 pt-4 w-full">
              <NativeButton glow wrapperClassName="w-full sm:w-auto max-sm:flex-1 max-sm:max-w-[300px]" className="w-full bg-[#1a5b6e] flex items-center justify-center text-white px-8 py-3.5 rounded-full font-bold text-[15px] hover:bg-[#134e5e] transition-colors shadow-lg shadow-[#1a5b6e]/20">
                Explore Trip Types
              </NativeButton>
              <NativeButton wrapperClassName="w-full sm:w-auto max-sm:flex-1 max-sm:max-w-[300px]" className="w-full border-[1.5px] border-[#1a5b6e] flex items-center justify-center text-[#1a5b6e] px-8 py-3.5 rounded-full font-bold text-[15px] hover:bg-[#1a5b6e]/5 transition-colors">
                Contact Us
              </NativeButton>
            </div>
          </div>
        </Reveal>

        {/* Right Graphic area */}
        <Reveal delay={0.3} direction="up" className="lg:w-[52%] relative mt-16 lg:mt-0 flex justify-center lg:justify-end w-full z-0 overflow-visible">
           <div className="relative w-full max-w-[750px] lg:max-w-[850px] flex items-center justify-center lg:justify-end scale-[1.3] sm:scale-[1.2] lg:scale-[1.25] xl:scale-[1.3] lg:-translate-x-[2%] xl:translate-x-[5%]">
             <img 
               src={heroImage} 
               alt="Hero graphic" 
               className="w-full h-auto object-contain object-right drop-shadow-2xl translate-x-12 sm:translate-x-16 lg:translate-x-0"
             />
           </div>
        </Reveal>
      </main>

      {/* Quick Destination Cards Section */}
      <Reveal>
        <section className="py-16 lg:py-24 relative z-10 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-6">
          <div className="mb-10 flex flex-col gap-3">
            <div className="flex flex-col md:flex-row justify-between lg:items-end gap-6">
              <div className="flex flex-col gap-3">
                <h2 
                  className="text-4xl md:text-5xl font-bold text-[#0A0A0A] tracking-tight"
                  style={{ fontFamily: "'Satoshi', sans-serif" }}
                >
                  Choose the kind of trip you're planning
                </h2>
                <p className="text-[#4A4A4A] text-lg max-w-2xl">
                  Start with the vacation style that fits your family best.
                </p>
              </div>
              <div className="hidden lg:flex items-center gap-3 shrink-0 mb-1">
                <button 
                  onClick={scrollLeft}
                  className="w-[46px] h-[46px] rounded-full border border-gray-200 flex items-center justify-center text-[#0A0A0A] hover:bg-[#1a5b6e] hover:border-[#1a5b6e] hover:text-white transition-all shadow-sm"
                  aria-label="Scroll left"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={scrollRight}
                  className="w-[46px] h-[46px] rounded-full border border-gray-200 flex items-center justify-center text-[#0A0A0A] hover:bg-[#1a5b6e] hover:border-[#1a5b6e] hover:text-white transition-all shadow-sm"
                  aria-label="Scroll right"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-lg:max-w-[1280px] max-lg:mx-auto max-lg:px-6 lg:pl-[max(1.5rem,calc(50%-616px))]">
          <div ref={scrollContainerRef} className="grid grid-cols-1 sm:grid-cols-2 max-lg:gap-6 lg:flex lg:overflow-x-auto lg:snap-x lg:snap-mandatory lg:pb-8 lg:gap-6 lg:[&::-webkit-scrollbar]:hidden lg:[-ms-overflow-style:none] lg:[scrollbar-width:none] lg:scroll-smooth">
            {/* Card 1 */}
            <div className="bg-white rounded-3xl p-1 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow group lg:min-w-[360px] lg:w-[360px] flex-shrink-0 lg:snap-start">
              <div className="rounded-[20px] overflow-hidden h-48 mb-5 relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1565132901931-7f3080fa364d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXNuZXklMjBjYXN0bGUlMjB0aGVtZSUyMHBhcmt8ZW58MXx8fHwxNzc4MDM2ODM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Disney Vacations"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col flex-grow px-4 pb-3">
                <h3 
                  className="text-xl xl:text-2xl font-semibold text-[#0A0A0A] mb-3 leading-tight"
                  style={{ fontFamily: "'Satoshi', sans-serif" }}
                >
                  Disney Vacations
                </h3>
                <p className="text-gray-500 text-sm xl:text-[15px] leading-relaxed mb-6 flex-grow">
                  Land and sea planning for magical family getaways.
                </p>
                <div className="pt-4 border-t border-gray-100 mt-auto flex items-center justify-between cursor-pointer group/btn">
                  <span className="font-semibold text-sm xl:text-[15px] text-[#0A0A0A] group-hover/btn:text-[#1a5b6e] transition-colors">
                    Explore Disney Trips
                  </span>
                  <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 text-gray-400 group-hover/btn:text-[#1a5b6e] group-hover/btn:translate-x-1 transition-all" />
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-3xl p-1 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow group lg:min-w-[360px] lg:w-[360px] flex-shrink-0 lg:snap-start">
              <div className="rounded-[20px] overflow-hidden h-48 mb-5 relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1775124849307-6dd7be897115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMHdhbGtpbmclMjBvbiUyMGJlYWNoJTIwdmFjYXRpb258ZW58MXx8fHwxNzc4MDM2ODM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Family Trips"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col flex-grow px-4 pb-3">
                <h3 
                  className="text-xl xl:text-2xl font-semibold text-[#0A0A0A] mb-3 leading-tight"
                  style={{ fontFamily: "'Satoshi', sans-serif" }}
                >
                  Family Trips
                </h3>
                <p className="text-gray-500 text-sm xl:text-[15px] leading-relaxed mb-6 flex-grow">
                  Thoughtful vacations designed for real family schedules and real family fun.
                </p>
                <div className="pt-4 border-t border-gray-100 mt-auto flex items-center justify-between cursor-pointer group/btn">
                  <span className="font-semibold text-sm xl:text-[15px] text-[#0A0A0A] group-hover/btn:text-[#1a5b6e] transition-colors">
                    View Family Trips
                  </span>
                  <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 text-gray-400 group-hover/btn:text-[#1a5b6e] group-hover/btn:translate-x-1 transition-all" />
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-3xl p-1 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow group lg:min-w-[360px] lg:w-[360px] flex-shrink-0 lg:snap-start">
              <div className="rounded-[20px] overflow-hidden h-48 mb-5 relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1770845386721-43aefbf86a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXhhcyUyMGRlc2VydCUyMHJvYWQlMjB0cmlwJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3ODAzNjgzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Road Trips from Texas"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col flex-grow px-4 pb-3">
                <h3 
                  className="text-xl xl:text-2xl font-semibold text-[#0A0A0A] mb-3 leading-tight"
                  style={{ fontFamily: "'Satoshi', sans-serif" }}
                >
                  Road Trips from Texas
                </h3>
                <p className="text-gray-500 text-sm xl:text-[15px] leading-relaxed mb-6 flex-grow">
                  Easy-to-plan road adventures, including van rental options through our local partnership.
                </p>
                <div className="pt-4 border-t border-gray-100 mt-auto flex items-center justify-between cursor-pointer group/btn">
                  <span className="font-semibold text-sm xl:text-[15px] text-[#0A0A0A] group-hover/btn:text-[#1a5b6e] transition-colors">
                    See Road Trip Ideas
                  </span>
                  <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 text-gray-400 group-hover/btn:text-[#1a5b6e] group-hover/btn:translate-x-1 transition-all" />
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-3xl p-1 shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow group lg:min-w-[360px] lg:w-[360px] flex-shrink-0 lg:snap-start">
              <div className="rounded-[20px] overflow-hidden h-48 mb-5 relative">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1683041133891-613b76cbebc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxha2UlMjBsYW5kc2NhcGUlMjBuYXR1cmV8ZW58MXx8fHwxNzc4MDM2ODM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Other Destinations"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col flex-grow px-4 pb-3">
                <h3 
                  className="text-xl xl:text-2xl font-semibold text-[#0A0A0A] mb-3 leading-tight"
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                Other Destinations
              </h3>
              <p className="text-gray-500 text-sm xl:text-[15px] leading-relaxed mb-6 flex-grow">
                Beach, mountain, city, or a little bit of everything — we'll help you narrow it down.
              </p>
              <div className="pt-4 border-t border-gray-100 mt-auto flex items-center justify-between cursor-pointer group/btn">
                <span className="font-semibold text-sm xl:text-[15px] text-[#0A0A0A] group-hover/btn:text-[#1a5b6e] transition-colors">
                  Browse Destinations
                </span>
                <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 text-gray-400 group-hover/btn:text-[#1a5b6e] group-hover/btn:translate-x-1 transition-all" />
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>
      </Reveal>

      {/* Intro Value Section */}
      <Reveal>
      <section className="py-20 lg:py-32 relative z-10 border-t border-gray-200/50">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-12 items-center lg:items-start">
            
            {/* Left Content - Image */}
            <div className="lg:w-1/2 w-full flex justify-center">
              <div className="relative w-full lg:w-[110%] max-w-[650px] flex justify-center">
                <ImageWithFallback 
                  src={familyTravelIntroImage}
                  alt="Family traveling together"
                  className="w-full h-auto object-cover scale-100 lg:scale-[1.1] transform-origin-center lg:-translate-x-8"
                />
              </div>
            </div>

            {/* Right Content - Text & Values */}
            <div className="lg:w-1/2 flex flex-col gap-10 lg:pl-12 lg:pt-8">
              
              <div className="flex flex-col gap-6">
                <h2 
                  className="text-4xl lg:text-[44px] xl:text-[52px] font-bold text-[#0A0A0A] leading-[1.15] tracking-tight"
                  style={{ fontFamily: "'Satoshi', sans-serif" }}
                >
                  Why choose us
                </h2>
                <p className="text-[#4A4A4A] text-[17px] leading-relaxed max-w-2xl">
                  Planning a vacation should feel exciting — not overwhelming. We help families sort through options, narrow down the best fit, and move forward with confidence.
                </p>
              </div>

              <div className="flex flex-col gap-8 mt-2">
                {/* Point 1 */}
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-[#1a5b6e]/10 text-[#1a5b6e] flex items-center justify-center shrink-0">
                    <Compass className="w-7 h-7" />
                  </div>
                  <div className="pt-1.5">
                    <h3 className="text-xl lg:text-2xl font-bold text-[#0A0A0A] mb-3" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                      Personal guidance
                    </h3>
                    <p className="text-[#4A4A4A] leading-relaxed text-[16px] lg:text-[17px]">
                      You’re not left figuring everything out on your own — we help guide the process from the first idea to the final plan.
                    </p>
                  </div>
                </div>

                {/* Point 2 */}
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-[#b99052]/10 text-[#b99052] flex items-center justify-center shrink-0">
                    <Users className="w-7 h-7" />
                  </div>
                  <div className="pt-1.5">
                    <h3 className="text-xl lg:text-2xl font-bold text-[#0A0A0A] mb-3" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                      Family-first recommendations
                    </h3>
                    <p className="text-[#4A4A4A] leading-relaxed text-[16px] lg:text-[17px]">
                      We focus on trips that make sense for families, schedules, budgets, and travel styles.
                    </p>
                  </div>
                </div>

                {/* Point 3 */}
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-[#1a5b6e]/10 text-[#1a5b6e] flex items-center justify-center shrink-0">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <div className="pt-1.5">
                    <h3 className="text-xl lg:text-2xl font-bold text-[#0A0A0A] mb-3" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                      Simple next steps
                    </h3>
                    <p className="text-[#4A4A4A] leading-relaxed text-[16px] lg:text-[17px]">
                      Our process is easy to follow, with clear forms, clear categories, and less guesswork.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* About Preview Section */}
      <Reveal>
      <section className="py-20 lg:py-32 relative z-10 bg-[#faf9f6]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
            
            {/* Left Content */}
            <div className="lg:w-1/2 flex flex-col gap-8 order-2 lg:order-1 relative z-10">
              <h2 
                className="text-4xl lg:text-[44px] xl:text-[48px] font-bold text-[#0A0A0A] leading-[1.15] tracking-tight"
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                Meet the family behind Whistle While You Wander
              </h2>
              <div className="flex flex-col gap-6 text-[#4A4A4A] text-[17px] leading-relaxed">
                <p>
                  We created Whistle While You Wander for families who want travel to feel more personal and less stressful. We believe the best trips start with thoughtful planning, clear communication, and a better understanding of what each family actually wants.
                </p>
                <p>
                  Whether you’re planning a Disney vacation, a family getaway, a road trip from Texas, or something completely different, our goal is to make the process feel simple, warm, and exciting from the very beginning.
                </p>
              </div>
              <div className="pt-2">
                <NativeButton glow className="bg-[#1a5b6e] text-white px-8 py-3.5 rounded-full font-bold text-[15px] hover:bg-[#134e5e] transition-colors shadow-lg shadow-[#1a5b6e]/20 flex items-center gap-2 w-fit">
                  Learn More About Us
                </NativeButton>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2 order-1 lg:order-2 w-[calc(100%+3rem)] -mx-6 lg:mx-0 lg:w-full">
              <div className="relative">
                <div className="relative aspect-[4/5] sm:aspect-[3/2] lg:aspect-[4/5]">
                  <ImageWithFallback 
                    src={aboutFamilyImage}
                    alt="The family behind Whistle While You Wander"
                    className="w-full h-full object-cover lg:rounded-none"
                  />
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
      </Reveal>

      {/* How It Works Section */}
      <Reveal>
      <section className="py-20 lg:py-32 bg-white relative">
        <div className="max-w-[1280px] mx-auto px-6">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
            <h2 className="text-4xl lg:text-[44px] xl:text-[48px] font-bold text-[#0A0A0A] leading-[1.15] tracking-tight mb-6" style={{ fontFamily: "'Satoshi', sans-serif" }}>
              How it works
            </h2>
            <p className="text-[#4A4A4A] text-lg lg:text-[19px] leading-relaxed">
              A simple process designed to help you move from idea to itinerary.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            
            {/* Left Image Area */}
            <div className="w-full lg:w-1/2">
              <div className="relative w-full flex flex-col">
                <ImageWithFallback 
                  src={planningProcessImage}
                  alt="Family travel planning"
                  className="w-full h-auto object-contain rounded-[16px]"
                />
                
                {/* Floating Glassy Card at Bottom */}
                <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 bg-black/20 backdrop-blur-md border border-white/20 rounded-[1.5rem] p-5 md:p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                  <p className="text-white font-medium text-sm md:text-base leading-snug drop-shadow-md sm:pr-4">
                    Plan your dream family adventure in minutes with our simple process
                  </p>
                  <NativeButton wrapperClassName="flex-shrink-0 w-full sm:w-auto" className="w-full sm:w-auto bg-white hover:bg-gray-50 transition-colors rounded-full px-5 h-12 flex items-center justify-center text-[#1a5b6e] shadow-lg gap-2 font-bold">
                    <span>Explore</span>
                    <ArrowRight className="w-5 h-5" />
                  </NativeButton>
                </div>
              </div>
            </div>

            {/* Right Steps Area */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4">
              
              {/* Step 1 */}
              <div className="flex gap-6 p-6 md:p-8 rounded-[1.5rem] bg-[#faf9f6]">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-xl font-bold text-[#1a5b6e]" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                  1
                </div>
                <div className="flex flex-col gap-2 pt-2.5">
                  <h3 className="text-[22px] font-bold text-[#0A0A0A]" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Choose your trip type
                  </h3>
                  <p className="text-[#4A4A4A] leading-relaxed text-[17px]">
                    Start with Disney, Family Trips, Road Trips from Texas, or Other Destinations.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-6 p-6 md:p-8 rounded-[1.5rem] bg-white hover:bg-[#faf9f6]/80 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#faf9f6] flex items-center justify-center flex-shrink-0 text-xl font-bold text-[#0A0A0A]" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                  2
                </div>
                <div className="flex flex-col gap-2 pt-2.5">
                  <h3 className="text-[22px] font-bold text-[#0A0A0A]" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Fill out a short form
                  </h3>
                  <p className="text-[#4A4A4A] leading-relaxed text-[17px]">
                    Tell us who’s traveling, what kind of trip you want, and when you’d like to go.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-6 p-6 md:p-8 rounded-[1.5rem] bg-white hover:bg-[#faf9f6]/80 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#faf9f6] flex items-center justify-center flex-shrink-0 text-xl font-bold text-[#0A0A0A]" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                  3
                </div>
                <div className="flex flex-col gap-2 pt-2.5">
                  <h3 className="text-[22px] font-bold text-[#0A0A0A]" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Get personalized help
                  </h3>
                  <p className="text-[#4A4A4A] leading-relaxed text-[17px]">
                    We review your request and help guide you toward the best-fit options for your family.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* Final CTA Section */}
      <Reveal>
      <section className="py-20 lg:py-32 bg-gradient-to-b from-white to-transparent relative">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="relative bg-[#1a5b6e] rounded-[2.5rem] overflow-hidden px-6 py-20 lg:py-32 text-center">
            {/* Background Image & Overlays */}
            <div className="absolute inset-0 w-full h-full z-0">
              <ImageWithFallback 
                src={ctaBackgroundImage}
                alt="Beautiful travel destination"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>

            <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto">
              <h2 
                className="text-4xl md:text-5xl lg:text-[64px] font-bold text-white leading-[1.15] tracking-tight mb-8" 
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                Ready to start planning your next trip?
              </h2>
              
              <p className="text-white text-lg md:text-xl lg:text-[24px] leading-relaxed mb-12 max-w-3xl font-light" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                Tell us what kind of vacation you’re thinking about, and we’ll help make the next steps feel easier.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center w-full">
                <NativeButton 
                  glow={true}
                  wrapperClassName="w-full sm:w-auto flex-1 max-w-[300px]"
                  className="w-full bg-[#1a5b6e] hover:bg-[#134e5e] text-white rounded-full px-10 h-[60px] text-[18px] font-bold shadow-lg shadow-[#1a5b6e]/20 transition-all flex items-center justify-center"
                >
                  Explore Trip Types
                </NativeButton>
                
                <NativeButton 
                  wrapperClassName="w-full sm:w-auto flex-1 max-w-[300px]"
                  className="w-full bg-white border-[1.5px] border-[#1a5b6e] text-[#1a5b6e] hover:bg-gray-50 rounded-full px-10 h-[60px] text-[18px] font-bold transition-all flex items-center justify-center"
                >
                  Contact Us
                </NativeButton>
              </div>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* Footer Section */}
      <Reveal direction="none">
      <footer className="bg-transparent pt-24 pb-12 relative z-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 mb-20">
            
            {/* Left Column */}
            <div className="flex flex-col justify-between">
              {/* Image & Description */}
              <div className="mb-16">
                <img 
                  src={logoImage} 
                  alt="Whistle While You Wander Travel Co." 
                  className="h-28 w-auto mb-6" 
                />
                <p className="text-[#4A4A4A] text-[17px]">
                  Family-focused travel planning.
                </p>
              </div>
              
              {/* Social Media */}
              <div>
                <h3 className="text-[#0A0A0A] text-xl font-semibold mb-6" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                  Social Media
                </h3>
                <div className="flex items-center gap-4">
                  <a href="#" className="w-[46px] h-[46px] rounded-full border border-gray-300 hover:bg-[#1a5b6e] hover:border-[#1a5b6e] hover:text-white flex items-center justify-center text-[#0A0A0A] transition-all" aria-label="Facebook">
                    <Facebook className="w-5 h-5" strokeWidth={1.5} />
                  </a>
                  <a href="#" className="w-[46px] h-[46px] rounded-full border border-gray-300 hover:bg-[#1a5b6e] hover:border-[#1a5b6e] hover:text-white flex items-center justify-center text-[#0A0A0A] transition-all" aria-label="Instagram">
                    <Instagram className="w-5 h-5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col justify-between">
              {/* Contact Info */}
              <div className="flex flex-col gap-4 text-[#4A4A4A] text-[17px] mb-16 lg:mt-6">
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#1a5b6e]" strokeWidth={1.5} />
                  111.111.1111
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#1a5b6e]" strokeWidth={1.5} />
                  WhistleWhileYouWander@gmail.com
                </p>
              </div>

              {/* Links Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
                {/* Explore */}
                <div>
                  <h4 className="text-[#0A0A0A] text-[13px] font-bold tracking-widest uppercase mb-8" style={{ fontFamily: "'Satoshi', sans-serif" }}>Explore</h4>
                  <ul className="flex flex-col gap-5">
                    <li><a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e] transition-colors text-[15px]">Home</a></li>
                    <li><a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e] transition-colors text-[15px]">About Us</a></li>
                    <li><a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e] transition-colors text-[15px]">Contact Us</a></li>
                  </ul>
                </div>
                {/* Destinations */}
                <div>
                  <h4 className="text-[#0A0A0A] text-[13px] font-bold tracking-widest uppercase mb-8" style={{ fontFamily: "'Satoshi', sans-serif" }}>Destinations</h4>
                  <ul className="flex flex-col gap-5">
                    <li><a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e] transition-colors text-[15px]">Disney Vacations</a></li>
                    <li><a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e] transition-colors text-[15px]">Family Trips</a></li>
                    <li><a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e] transition-colors text-[15px]">Road Trips from Texas</a></li>
                    <li><a href="#" className="text-[#4A4A4A] hover:text-[#1a5b6e] transition-colors text-[15px]">Other Destinations</a></li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
          
          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-200/60 flex items-center justify-center">
            <p className="text-[#4A4A4A] text-[15px]">
              &copy; Whistle While You Wander Travel Co.
            </p>
          </div>
        </div>
      </footer>
      </Reveal>

      </div>
    </div>
  );
}
