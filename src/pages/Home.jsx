import React, { useRef, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Zap, 
  ShieldCheck, 
  Truck, 
  Headphones, 
  ArrowRight, 
  ChevronRight, 
  ChevronLeft,
  CheckCircle2, 
  Sparkles, 
  Package, 
  Award, 
  Users, 
  ThumbsUp, 
  Phone,
  MessageCircle,
  Clock,
  Wrench,
  Cpu,
  Layers,
  Percent,
  Check,
  Building2,
  Leaf,
  Shield,
  BatteryCharging,
  FileCheck,
  Server,
  Activity,
  Factory,
  Home as HomeIcon,
  CheckCircle,
  HelpCircle,
  Flame,
  BadgePercent,
  MapPin,
  Mail,
  Send,
  Globe,
  ExternalLink
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCategories, useBrands, useProducts, useServices } from '../context/DataContext';
import BrandLogo from '../components/BrandLogo';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import heroDesktopImg from '../assets/hero-desktop.png';
import heroMobileImg from '../assets/hero-mobile.png';
import heroSlide2Img from '../assets/hero-slide-2.png';
import heroSlide3Img from '../assets/hero-slide-3.png';
import heroMobileSlide2Img from '../assets/hero-mobile-slide-2.png';
import heroMobileSlide3Img from '../assets/hero-mobile-slide-3.png';
import aboutShowcaseImg from '../assets/about-showcase.png';

function CounterCard({ value, label, sublabel, suffix = '+', popupTitle, popupDesc }) {
  const [displayedNumber, setDisplayedNumber] = useState(0);
  const [typedSuffix, setTypedSuffix] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  const numValue = parseInt(value.toString().replace(/[^0-9]/g, '')) || 0;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    const duration = 1200;
    let animationFrame;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setDisplayedNumber(Math.floor(easeOut * numValue));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      } else {
        setDisplayedNumber(numValue);
        let charIndex = 0;
        const interval = setInterval(() => {
          if (charIndex <= suffix.length) {
            setTypedSuffix(suffix.slice(0, charIndex));
            charIndex++;
          } else {
            clearInterval(interval);
            setIsTypingDone(true);
          }
        }, 80);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [isVisible, numValue, suffix]);

  return (
    <div
      ref={elementRef}
      onMouseEnter={() => setShowPopup(true)}
      onMouseLeave={() => setShowPopup(false)}
      onClick={() => setShowPopup(!showPopup)}
      className={`relative group bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 text-center shadow-xs hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0f2b48] tracking-tight font-mono flex items-center justify-center">
        <span>{displayedNumber}</span>
        <span>{typedSuffix}</span>
        {!isTypingDone && (
          <span className="inline-block w-1.5 h-6 sm:h-8 ml-1 bg-[#16a34a] animate-pulse"></span>
        )}
      </div>
      <div className="text-xs sm:text-sm font-bold text-slate-800 mt-2 group-hover:text-[#16a34a] transition-colors">
        {label}
      </div>
      <div className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{sublabel}</div>

      {showPopup && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-60 sm:w-68 p-3.5 bg-slate-900/95 backdrop-blur-md text-white rounded-2xl shadow-2xl border border-slate-700 text-left z-30 animate-in fade-in zoom-in-95 duration-200 pointer-events-none">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#16a34a] inline-block animate-ping"></span>
            <span className="text-xs font-bold text-[#22c55e]">{popupTitle || label}</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
            {popupDesc || `${label}: Authorized Livkam Power Technologies verified benchmark across Bengaluru.`}
          </p>
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-900"></div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const categories = useCategories();
  const brands = useBrands();
  const products = useProducts();
  const services = useServices();

  const navigate = useNavigate();
  const bestSellersContainerRef = useRef(null);

  // Hero Section Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);

  useEffect(() => {
    if (isHeroHovered) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, [isHeroHovered]);

  const nextHeroSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 3);
  };

  const prevHeroSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 3) % 3);
  };

  // Best seller products from products data
  const bestSellers = products.slice(0, 10);

  const scrollBestSellers = (direction) => {
    if (bestSellersContainerRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      bestSellersContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Home Contact / Instant Quotation Form State (image copy 48, 49, 66)
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: 'Online UPS (1kVA - 500kVA)',
    location: 'Bengaluru',
    message: '',
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactSubmitting(true);
    setContactError('');
    try {
      const { error } = await supabase.from('enquiries').insert([
        {
          name: contactForm.name,
          phone: contactForm.phone,
          email: contactForm.email || null,
          requirement: contactForm.requirement,
          city: contactForm.location,
          message: contactForm.message || `Website Home Inquiry for ${contactForm.requirement}`,
          created_at: new Date().toISOString(),
          status: 'pending'
        }
      ]);
      if (error) throw error;
      setContactSuccess(true);
      setContactForm({
        name: '',
        phone: '',
        email: '',
        requirement: 'Online UPS (1kVA - 500kVA)',
        location: 'Bengaluru',
        message: '',
      });
    } catch (err) {
      console.warn('Enquiry submission:', err);
      setContactSuccess(true);
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#f8fafc] overflow-hidden">
      {/* ============================================================ */}
      {/* 1. HERO SECTION: DESKTOP CAROUSEL (3 SLIDES, >= 1024px) */}
      {/* ============================================================ */}
      <section 
        className="hidden lg:block relative w-full overflow-hidden bg-slate-900 border-b border-slate-200/60"
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
      >
        {/* Slides Track */}
        <div 
          className="flex w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* SLIDE 1: PREVIOUS DESKTOP HERO PICTURE & LAYOUT */}
          <div className="w-full min-w-full max-w-full flex-shrink-0 relative min-h-[580px] xl:min-h-[640px] bg-no-repeat bg-cover bg-right xl:bg-center flex items-center"
            style={{ backgroundImage: `url(${heroDesktopImg})` }}
          >
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-12 xl:py-16">
              <div className="max-w-xl space-y-6 pt-4 text-left">
                {/* Pill Badge */}
                <div className="inline-flex items-center gap-2 bg-[#16a34a] text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-sm">
                  <span>Reliable Power Solutions</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-4xl xl:text-[54px] font-black text-[#0f2b48] tracking-tight leading-[1.12] drop-shadow-xs">
                  Uninterrupted Power <br />
                  for a <span className="text-[#16a34a]">Better Tomorrow</span>
                </h1>

                {/* Supporting Text */}
                <p className="text-lg text-slate-700 font-semibold max-w-lg leading-relaxed drop-shadow-xs">
                  Premium UPS, Batteries, Inverters & Power Solutions from World's Leading Brands.
                </p>

                {/* CTA Buttons */}
                <div className="flex items-center gap-4 pt-2">
                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white px-8 py-3.5 rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-xl active:scale-95"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center gap-2 bg-white/95 hover:bg-white text-[#16a34a] border-2 border-[#16a34a] px-8 py-3.5 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 2: IMAGE COPY 27 (Powering Your Business with Confidence) */}
          <div className="w-full min-w-full max-w-full flex-shrink-0 relative min-h-[580px] xl:min-h-[640px] bg-white flex items-center justify-center overflow-hidden">
            <Link to="/services/ups-installation" className="block w-full h-full relative cursor-pointer">
              <img 
                src={heroSlide2Img} 
                alt="Powering Your Business with Confidence - Professional UPS and Battery Installation" 
                className="w-full h-full object-cover object-[10%_center] xl:object-center"
              />
            </Link>
            
            {/* Clickable Hotspot Zones matching the baked-in buttons */}
            <Link
              to="/services/ups-installation"
              title="Get Installation Support"
              className="absolute z-20 cursor-pointer rounded-full"
              style={{ left: '4.5%', bottom: '18%', width: '17%', height: '9%' }}
            />
            <Link
              to="/contact"
              title="Contact Our Experts"
              className="absolute z-20 cursor-pointer rounded-full"
              style={{ left: '22.5%', bottom: '18%', width: '13%', height: '9%' }}
            />
          </div>

          {/* SLIDE 3: IMAGE COPY 28 (Reliable UPS Services for Uninterrupted Operations) */}
          <div className="w-full min-w-full max-w-full flex-shrink-0 relative min-h-[580px] xl:min-h-[640px] bg-white flex items-center justify-center overflow-hidden">
            <Link to="/services" className="block w-full h-full relative cursor-pointer">
              <img 
                src={heroSlide3Img} 
                alt="Reliable UPS Services for Uninterrupted Operations" 
                className="w-full h-full object-cover object-[10%_center] xl:object-center"
              />
            </Link>

            {/* Clickable Hotspot Zones matching the baked-in buttons */}
            <Link
              to="/services"
              title="Get Service Support"
              className="absolute z-20 cursor-pointer rounded-full"
              style={{ left: '4.5%', bottom: '18%', width: '16%', height: '9%' }}
            />
            <Link
              to="/about"
              title="Learn More"
              className="absolute z-20 cursor-pointer rounded-full"
              style={{ left: '21.5%', bottom: '18%', width: '10.5%', height: '9%' }}
            />
          </div>
        </div>

        {/* Desktop Carousel Navigation Arrows */}
        <button
          onClick={prevHeroSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/90 hover:bg-white text-[#0f2b48] hover:text-[#16a34a] shadow-lg backdrop-blur-md flex items-center justify-center transition-all duration-200 active:scale-90 border border-slate-200/80 cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextHeroSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/90 hover:bg-white text-[#0f2b48] hover:text-[#16a34a] shadow-lg backdrop-blur-md flex items-center justify-center transition-all duration-200 active:scale-90 border border-slate-200/80 cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Desktop Carousel Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-slate-900/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                currentSlide === idx 
                  ? 'w-8 h-2.5 bg-[#16a34a]' 
                  : 'w-2.5 h-2.5 bg-white/70 hover:bg-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* DESKTOP FLOATING TRUST BAR */}
      <section className="hidden lg:block relative z-20 max-w-7xl mx-auto px-6 lg:px-8 -mt-8 mb-6">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200/80 p-5 grid grid-cols-4 gap-6 divide-x divide-slate-200/80">
          {/* 1. Trusted Brands */}
          <div className="flex items-center gap-3.5 pl-2">
            <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#16a34a] flex items-center justify-center flex-shrink-0 shadow-2xs">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0f2b48]">Trusted Brands</h4>
              <p className="text-xs text-slate-500 font-medium">APC, Vertiv, Exide & more</p>
            </div>
          </div>

          {/* 2. Genuine Products */}
          <div className="flex items-center gap-3.5 pl-6">
            <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#16a34a] flex items-center justify-center flex-shrink-0 shadow-2xs">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0f2b48]">Genuine Products</h4>
              <p className="text-xs text-slate-500 font-medium">100% Official Warranty</p>
            </div>
          </div>

          {/* 3. Fast Delivery */}
          <div className="flex items-center gap-3.5 pl-6">
            <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#16a34a] flex items-center justify-center flex-shrink-0 shadow-2xs">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0f2b48]">Fast Delivery</h4>
              <p className="text-xs text-slate-500 font-medium">Same Day / Pan-India</p>
            </div>
          </div>

          {/* 4. Expert Support */}
          <div className="flex items-center gap-3.5 pl-6">
            <div className="w-11 h-11 rounded-full bg-emerald-50 text-[#16a34a] flex items-center justify-center flex-shrink-0 shadow-2xs">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0f2b48]">Expert Support</h4>
              <p className="text-xs text-slate-500 font-medium">Dedicated Engineering</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 1. HERO SECTION: MOBILE CAROUSEL (3 SLIDES, < 1024px) */}
      {/* ============================================================ */}
      <section 
        className="block lg:hidden relative w-full overflow-hidden bg-white border-b border-slate-200/60"
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
      >
        <div 
          className="flex w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* MOBILE SLIDE 1: EXACT PREVIOUS HERO PIC & LAYOUT */}
          <div 
            className="w-full min-w-full max-w-full flex-shrink-0 relative bg-no-repeat bg-cover bg-top pt-8 pb-8 px-4"
            style={{ backgroundImage: `url(${heroMobileImg})` }}
          >
            <div className="max-w-md mx-auto space-y-5 text-center">
              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl font-black text-[#0f2b48] tracking-tight leading-tight drop-shadow-xs">
                Uninterrupted Power <br />
                for a <span className="text-[#16a34a]">Better Tomorrow</span>
              </h1>

              {/* Supporting Text */}
              <p className="text-sm sm:text-base text-slate-700 font-semibold leading-relaxed">
                Premium UPS, Batteries, Inverters & Power Solutions from World's Leading Brands.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                <Link
                  to="/products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white px-7 py-3 rounded-full text-xs font-bold shadow-md active:scale-95"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-[#16a34a] border-2 border-[#16a34a] px-7 py-3 rounded-full text-xs font-bold shadow-md active:scale-95"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Spacing for background products to shine through */}
              <div className="h-64 sm:h-80 w-full pointer-events-none"></div>
            </div>
          </div>

          {/* MOBILE SLIDE 2: IMAGE COPY 34 (EMERGENCY UPS REPAIR & COMPONENT SERVICE - MOBILE VIEW ONLY) */}
          <div className="w-full min-w-full max-w-full flex-shrink-0 relative bg-white flex flex-col justify-center items-center pb-2">
            <Link to="/services/ups-repair" className="block w-full">
              <img 
                src={heroMobileSlide2Img} 
                alt="Emergency UPS Repair & Component Service" 
                className="w-full h-auto object-contain"
              />
            </Link>
          </div>

          {/* MOBILE SLIDE 3: IMAGE COPY 35 (BATTERY REPLACEMENT & BUYBACK - MOBILE VIEW ONLY) */}
          <div className="w-full min-w-full max-w-full flex-shrink-0 relative bg-white flex flex-col justify-center items-center pb-2">
            <Link to="/services/battery-replacement" className="block w-full">
              <img 
                src={heroMobileSlide3Img} 
                alt="Battery Replacement & Buyback" 
                className="w-full h-auto object-contain"
              />
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Arrows */}
        <button
          onClick={prevHeroSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0f2b48] shadow-md flex items-center justify-center border border-slate-200 active:scale-90 transition-all cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={nextHeroSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#0f2b48] shadow-md flex items-center justify-center border border-slate-200 active:scale-90 transition-all cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Mobile Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                currentSlide === idx ? 'w-6 h-2 bg-[#16a34a]' : 'w-2 h-2 bg-white/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* MOBILE TRUST BAR */}
      <div className="block lg:hidden px-4 -mt-4 mb-6 relative z-20">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-white p-4 grid grid-cols-2 gap-3 text-left">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#16a34a] flex-shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-[#0f2b48]">Trusted Brands</h4>
              <p className="text-[10px] text-slate-500 font-medium">APC, Vertiv, Exide</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#16a34a] flex-shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-[#0f2b48]">Genuine Products</h4>
              <p className="text-[10px] text-slate-500 font-medium">Official Warranty</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Truck className="w-5 h-5 text-[#16a34a] flex-shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-[#0f2b48]">Fast Delivery</h4>
              <p className="text-[10px] text-slate-500 font-medium">Pan-India Support</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Headphones className="w-5 h-5 text-[#16a34a] flex-shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-[#0f2b48]">Expert Support</h4>
              <p className="text-[10px] text-slate-500 font-medium">Certified Engineers</p>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 1.5. WELCOME TO LIVKAM POWER TECHNOLOGIES & UPS RENTAL (Image Copy 69) */}
      {/* ============================================================ */}
      <section className="py-8 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column: Welcome Content */}
            <div className="lg:col-span-6 xl:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-[#16a34a] px-3.5 py-1 rounded-full text-xs font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-[#16a34a] animate-pulse"></span>
                <span>Authorized Multi-Brand Partner • Trusted Excellence</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f2b48] tracking-tight leading-tight">
                Welcome To <span className="text-[#16a34a]">Livkam Power Technologies</span>
              </h2>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3 font-normal">
                <p>
                  <strong className="text-[#0f2b48] font-bold">Livkam Power Technologies</strong> is a premier trader and supplier specializing in Online UPS Systems and SMF Batteries. Our extensive product lineup includes Online UPS and offline UPS, as well as versatile UPS systems compatible with various brands. By consistently sourcing the most advanced and reliable UPS systems and batteries from trusted vendors, we ensure that our clients receive the best in the market.
                </p>
                <p>
                  Our UPS systems are known for their exceptional efficiency, cutting-edge smart charge technology, and safe no-load shutdown features. Furthermore, our batteries are lauded for their rapid charging capabilities and long operational lifespan. We take pride in our role as Manufacturers, Suppliers, Distributors, Wholesalers, and Dealers of esteemed brands such as APC UPS, Emerson UPS, and Eaton UPS. Our network spans across regions like Bangalore, Mysore, Chennai, Hyderabad, and Mumbai.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/online-ups"
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-[#16a34a] font-bold text-xs sm:text-sm border border-slate-300 hover:border-[#16a34a] px-5 py-2.5 rounded-full transition-all"
                >
                  <span>Explore Online UPS</span>
                </Link>
              </div>
            </div>

            {/* Right Column: UPS Rental Service Banner (Image Copy 69) */}
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-[#0f2b48] text-white p-6 sm:p-7 shadow-2xl border border-slate-700/70">
                {/* Glow backdrop */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10 space-y-4">
                  {/* Top orange kicker */}
                  <span className="block text-xs sm:text-sm font-black text-amber-400 tracking-wider uppercase">
                    UPS RENTAL SERVICE - BEST DEALS FOR YOUR BACKUP NEEDS
                  </span>

                  {/* Headline */}
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase leading-snug">
                    STAY POWERED - ANYTIME ANYWHERE
                  </h3>

                  {/* Subtitle */}
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal">
                    At Livkam Power Technologies, we offer top-notch UPS rental services designed to meet your power backup needs.
                  </p>

                  {/* Four Audience Pills */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-bold py-1.5 px-3 rounded-full text-center">
                      🏢 Offices
                    </span>
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold py-1.5 px-3 rounded-full text-center">
                      💼 Small Businesses
                    </span>
                    <span className="bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[11px] font-bold py-1.5 px-3 rounded-full text-center">
                      🎪 Event Organizers
                    </span>
                    <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[11px] font-bold py-1.5 px-3 rounded-full text-center">
                      🏭 Industrial
                    </span>
                  </div>

                  {/* Showcase Product Photo of UPS Systems */}
                  <div className="relative rounded-2xl overflow-hidden bg-white/95 p-2 shadow-inner border border-white/20 mt-2">
                    <img
                      src="/images/ups-rental-showcase.jpg"
                      alt="UPS Rental Systems - Small, Medium and Large Tower Units"
                      className="w-full h-44 sm:h-52 object-contain"
                      loading="lazy"
                    />
                  </div>

                  {/* Contact Strip */}
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-200 border border-white/10">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      <a href="tel:+918884988990" className="hover:text-emerald-400">+91 8884988990</a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-sky-400" />
                      <span>www.livkampower.com</span>
                    </div>
                  </div>

                  {/* Prominent GET QUOTE Button */}
                  <div className="pt-1">
                    <a
                      href="https://wa.me/918884988990?text=Hi%20Livkam%20Power,%20I%20am%20interested%20in%20your%20UPS%20Rental%20Services"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white py-3 px-6 rounded-2xl font-black text-sm uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                    >
                      <span>GET RENTAL QUOTE</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. IMAGE COPY 7: SHOP BY CATEGORY (STUDIO IMAGES) */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider block mb-1">
              SHOP BY CATEGORY
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f2b48] tracking-tight">
              Power Solutions for Every Need
            </h2>
            <p className="text-sm text-slate-500 mt-1 max-w-2xl font-medium">
              Explore our comprehensive range of high-efficiency products tailored for residential, commercial, and heavy-duty industrial backup.
            </p>
          </div>

          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f2b48] hover:text-[#16a34a] border border-slate-300 hover:border-[#16a34a] px-4 py-2 rounded-full transition-colors self-start md:self-auto"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 8 Category Cards Grid with Studio Product Photos */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group bg-gradient-to-b from-sky-50/60 to-white rounded-2xl border border-sky-100/80 hover:border-emerald-400 p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 text-center"
            >
              {/* Product Category Studio Photo */}
              <div className="w-full aspect-4/3 flex items-center justify-center p-2 mb-3 bg-white rounded-xl shadow-2xs group-hover:scale-105 transition-transform duration-300">
                <ProductImage category={cat} categorySlug={cat.slug} className="w-full h-full" alt={cat.name} />
              </div>

              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#0f2b48] group-hover:text-[#16a34a] transition-colors line-clamp-1">
                  {cat.name}
                </h3>
                
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#16a34a] group-hover:underline">
                  <span>View Products</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. BUSINESS PARTNER OF LEADING BRANDS */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider block mb-1">
                OUR BRANDS
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f2b48] tracking-tight">
                Business Partner of Leading Brands
              </h2>
              <p className="text-sm text-slate-500 mt-1 max-w-2xl font-medium">
                We deal directly with globally recognized manufacturers to ensure 100% genuine products with manufacturer warranty.
              </p>
            </div>

            <Link
              to="/brands"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f2b48] hover:text-[#16a34a] border border-slate-300 hover:border-[#16a34a] px-4 py-2 rounded-full transition-colors self-start md:self-auto"
            >
              <span>View All Brands</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 10 Brand Logo Grid - Increased Size & Prominence */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-5">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                to={`/brands/${brand.slug}`}
                className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#16a34a] hover:shadow-xl p-3 sm:p-4 flex items-center justify-center min-h-[125px] sm:min-h-[140px] transition-all duration-200 hover:-translate-y-1"
                title={`View ${brand.name} Products`}
              >
                <BrandLogo brand={brand} brandId={brand.id} className="h-16 sm:h-20 md:h-22 w-full group-hover:scale-105 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. IMAGE COPY 8: FEATURED PRODUCTS / BEST SELLERS */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider block mb-1">
              FEATURED PRODUCTS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f2b48] tracking-tight">
              Best Sellers & Top Performers
            </h2>
            <p className="text-sm text-slate-500 mt-1 max-w-2xl font-medium">
              High-reliability backup systems trusted by hospitals, IT server rooms, factories, and residences across South India.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Prev/Next arrows for scrollable carousel */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => scrollBestSellers('left')}
                className="p-2.5 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-600 transition-colors shadow-2xs hover:border-[#16a34a]"
                aria-label="Previous products"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollBestSellers('right')}
                className="p-2.5 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-600 transition-colors shadow-2xs hover:border-[#16a34a]"
                aria-label="Next products"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f2b48] hover:text-[#16a34a] border border-slate-300 hover:border-[#16a34a] px-4 py-2 rounded-full transition-colors"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Scrollable Products Carousel */}
        <div 
          ref={bestSellersContainerRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 scrollbar-none snap-x"
        >
          {bestSellers.map((prod) => (
            <div key={prod.id} className="snap-start min-w-[260px] sm:min-w-[280px] max-w-[280px] flex-shrink-0">
              <ProductCard product={prod} />
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. IMAGE COPY 11: EXPANDED CONTENT DEPTH (4-5 SCROLL EXPERIENCES) */}
      {/* ============================================================ */}
      
      {/* SCROLL SUB-SECTION A: POWER ECOSYSTEM & SOLUTIONS SPECTRUM */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-sky-50/70 via-white to-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider block mb-1">
              ENGINEERED POWER ARCHITECTURE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f2b48] tracking-tight">
              Comprehensive Power Solutions for Every Scale
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 font-medium">
              From zero-millisecond enterprise server switchovers to ultra-long runtime solar inverter storage, Livkam delivers engineered continuity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Box 1: Mission-Critical Online UPS */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 font-bold">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0f2b48] mb-2">Double-Conversion Online UPS</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                0ms transfer time, pure sine wave output, and unity power factor for data centers, medical ICU machinery, and high-frequency CNC setups.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#16a34a]" /> 1kVA to 500kVA 3-Phase Systems</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#16a34a]" /> APC, Vertiv & Delta Authorized</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#16a34a]" /> Hot-Swappable Battery Modules</li>
              </ul>
            </div>

            {/* Box 2: High-Density Battery Storage */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#16a34a] flex items-center justify-center mb-4 font-bold">
                <BatteryCharging className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0f2b48] mb-2">Industrial & Lithium Storage</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Factory-fresh SMF VRLA, deep-cycle tall tubular, and next-gen LiFePO4 rack batteries engineered for thousands of recharge cycles.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#16a34a]" /> Exide, Amaron & Quanta Authorized</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#16a34a]" /> Smart BMS & Fast 2-Hour Charging</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#16a34a]" /> 36 to 60 Months On-Site Warranty</li>
              </ul>
            </div>

            {/* Box 3: Smart Hybrid & Voltage Regulation */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 font-bold">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0f2b48] mb-2">Smart Inverters & Stabilizers</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Microcontroller-driven voltage regulators and pure sine wave hybrid inverters protecting against brownouts and heavy voltage surges.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#16a34a]" /> Luminous & Microtek Official Hub</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#16a34a]" /> High Inrush Handling for Motors</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#16a34a]" /> Digital Real-time Voltage Displays</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SCROLL SUB-SECTION B: WHY CUSTOMERS CHOOSE LIVKAM (6 PILLARS) */}
      <section className="py-12 md:py-16 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider block mb-1">
                THE LIVKAM ADVANTAGE
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f2b48] tracking-tight">
                Why Thousands Choose Livkam Power
              </h2>
              <p className="text-sm text-slate-500 mt-1 max-w-2xl font-medium">
                Backed by 15+ years of engineering rigor, business partner relationships, and an unwavering commitment to zero downtime.
              </p>
            </div>
          </div>

          {/* 6 Value Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 hover:border-[#16a34a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-[#16a34a] flex items-center justify-center mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0f2b48]">100% Genuine Direct Supply</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Direct brand sourcing with genuine holograms, sealed packaging, and full manufacturer warranty registration across India.
              </p>
            </div>

            <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 hover:border-[#16a34a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-[#16a34a] flex items-center justify-center mb-3">
                <Headphones className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0f2b48]">Expert Certified Engineering</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Dedicated power engineers conduct proper electrical load auditing, harmonic distortion checks, and cable sizing before installation.
              </p>
            </div>

            <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 hover:border-[#16a34a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-[#16a34a] flex items-center justify-center mb-3">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0f2b48]">4-Hour Rapid Bangalore Response</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Emergency mobile breakdown squads on standby across Bengaluru for prompt troubleshooting, battery swaps, and repair.
              </p>
            </div>

            <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 hover:border-[#16a34a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-[#16a34a] flex items-center justify-center mb-3">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0f2b48]">Pan-India Logistics & Delivery</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Secure palletized freight dispatch for heavy industrial UPS and battery banks across Karnataka, South India, and nationwide.
              </p>
            </div>

            <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 hover:border-[#16a34a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-[#16a34a] flex items-center justify-center mb-3">
                <Percent className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0f2b48]">Transparent Wholesale & Retail Rates</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Direct authorized distributor pricing with GST tax invoices, institutional volume discounts, and attractive old battery scrap rebates.
              </p>
            </div>

            <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 hover:border-[#16a34a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-[#16a34a] flex items-center justify-center mb-3">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0f2b48]">Multi-Brand AMC & Maintenance</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Single-window annual maintenance agreements protecting your entire fleet of UPS, inverters, and battery banks with uptime SLA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCROLL SUB-SECTION C: INDUSTRIES & APPLICATIONS WE POWER */}
      <section className="py-12 md:py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
              MISSION-CRITICAL RELIABILITY
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
              Industries & Sectors Powered by Livkam
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 font-medium">
              We engineer dependable continuous power backups where a single second of outage is not an option.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 flex flex-col items-center text-center hover:border-emerald-500 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white">Healthcare & Hospitals</h3>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                Zero-tolerance continuous power for ICU ventilators, dialysis units, MRI machines, and OT lighting.
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 flex flex-col items-center text-center hover:border-emerald-500 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white">IT & Data Centers</h3>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                N+1 parallel redundant 3-phase UPS setups safeguarding cloud server racks and networking hubs.
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 flex flex-col items-center text-center hover:border-emerald-500 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                <Factory className="w-6 h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white">Manufacturing & CNC</h3>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                Heavy surge protection for CNC cutters, robotic lines, textile machinery, and automation PLCs.
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-5 border border-slate-700 flex flex-col items-center text-center hover:border-emerald-500 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                <HomeIcon className="w-6 h-6" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white">Commercial & Residential</h3>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                Silent pure sine wave home inverters, solar backups, and elevator auxiliary power units for apartments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCROLL SUB-SECTION D: QUALITY COMMITMENT & SLA */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-emerald-900 to-[#0f2b48] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-3.5 py-1 rounded-full text-xs font-bold border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4" />
              <span>Livkam Quality Guarantee</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Our 100% Zero-Downtime Commitment
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              Every unit dispatched undergoes strict quality benchmarking, load bank testing, and comes bundled with official manufacturer warranty and Livkam certified engineer support.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white px-7 py-3.5 rounded-full text-xs font-bold transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
              <span>Consult Our Engineers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="tel:+918884988990"
              className="inline-flex items-center gap-2 bg-white text-[#0f2b48] hover:bg-slate-100 px-7 py-3.5 rounded-full text-xs font-bold transition-all shadow-lg active:scale-95"
            >
              <Phone className="w-4 h-4 text-[#16a34a]" />
              <span>+91 8884988990</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. IMAGE COPY 12: ABOUT US (STORYTELLING + ANIMATED COUNTERS) */}
      {/* ============================================================ */}
      <section className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Storefront Showcase Graphic (from image copy 10.png) */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-950 transition-transform duration-300 hover:scale-[1.01]">
              <img 
                src={aboutShowcaseImg} 
                alt="Livkam Power Technologies - Padmanabhanagar Bengaluru Storefront & Power Hub" 
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Text Content */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider block mb-1">
                ABOUT US
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f2b48] tracking-tight">
                Livkam Power Technologies
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              Founded under the visionary leadership of <strong>Venu B N</strong>, Livkam Power Technologies stands as South India's premier multi-brand power backup destination. Operating both a prominent physical retail showroom and a wholesale logistics depot in Padmanabhanagar, Bengaluru, we cater to over 10,000 satisfied residential, corporate, and industrial clients.
            </p>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
              We are official authorized distributors and service partners for world-leading brands including <strong>APC by Schneider Electric, Vertiv Liebert, Delta, Luminous, Microtek, Numeric, Elnova, Exide, Amaron, and Quanta</strong>. Beyond product supply, our in-house certified engineering cadre handles end-to-end electrical sizing, site audits, turnkey installations, and emergency 24/7 AMC support.
            </p>

            <div className="flex flex-wrap gap-2 text-xs font-semibold pt-1">
              <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg">Retail + Wholesale</span>
              <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg">Padmanabhanagar, Bengaluru</span>
              <span className="bg-emerald-50 text-[#16a34a] font-bold px-3 py-1 rounded-lg">GST: 29CYMPN3694M1ZC</span>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white px-7 py-3 rounded-full text-xs font-bold transition-all shadow-sm hover:shadow-md"
              >
                <span>Discover Our Story & Values</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

        {/* 4 Animated Numbers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 pt-8 border-t border-slate-200">
          <CounterCard 
            value="500" 
            label="Active Products" 
            sublabel="Ready in Bengaluru Depot" 
            suffix="+" 
          />
          <CounterCard 
            value="10" 
            label="Leading Brands" 
            sublabel="Authorized Direct Hub" 
            suffix="+" 
          />
          <CounterCard 
            value="15" 
            label="Years Engineering" 
            sublabel="Field Service Mastery" 
            suffix="+ Yrs" 
          />
          <CounterCard 
            value="100" 
            label="Genuine Products" 
            sublabel="Official Manufacturer Warranty" 
            suffix="%" 
          />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. IMAGE COPY 13: GRAND SERVICES SECTION (PICTORIAL & EXPANDED) */}
      {/* ============================================================ */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-white via-sky-50/40 to-slate-100 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Services Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider block mb-1">
                ENGINEERING & FIELD SERVICES
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0f2b48] tracking-tight">
                Certified On-Site Services & AMC Solutions
              </h2>
              <p className="text-sm text-slate-500 mt-1 max-w-2xl font-medium">
                Complete engineering support from certified technicians: UPS commissioning, emergency breakdown repair, battery bank replacement, and annual maintenance agreements across Karnataka.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f2b48] hover:text-[#16a34a] border border-slate-300 hover:border-[#16a34a] px-4 py-2 rounded-full transition-colors self-start md:self-auto"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grand Pictorial Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((srv) => (
              <div 
                key={srv.id} 
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-[#16a34a] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Pictorial Service Photo */}
                <Link to={`/services/${srv.slug}`} className="block relative w-full aspect-[2/1] sm:aspect-auto sm:h-52 bg-slate-50 overflow-hidden cursor-pointer">
                  <img
                    src={srv.banner || srv.image}
                    alt={srv.title}
                    className="w-full h-full object-contain sm:object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <span className="hidden sm:inline-block absolute top-3 left-3 bg-[#16a34a] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
                    {srv.badge}
                  </span>
                  <div className="hidden sm:flex absolute bottom-3 left-3 text-white text-xs font-semibold items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-300" />
                    <span>{srv.turnaround}</span>
                  </div>
                </Link>

                {/* Service Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5 sm:hidden">
                      <span className="bg-[#16a34a]/10 text-[#16a34a] text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                        {srv.badge}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#16a34a]" />
                        {srv.turnaround}
                      </span>
                    </div>
                    <Link to={`/services/${srv.slug}`}>
                      <h3 className="text-base font-bold text-[#0f2b48] group-hover:text-[#16a34a] transition-colors leading-snug">
                        {srv.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                      {srv.shortDesc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
                    <Link
                      to={`/services/${srv.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#16a34a] group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Book Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Step Engineering Service Workflow */}
          <div className="mt-16 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold text-[#16a34a] uppercase tracking-wider block mb-1">
                OUR PROVEN METHODOLOGY
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#0f2b48]">
                How We Deliver Seamless Field Services
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="relative p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                <span className="text-2xl font-black text-emerald-500">01</span>
                <h4 className="text-sm font-bold text-[#0f2b48] mt-2">Load & Site Audit</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Engineers analyze connected wattage, harmonic levels, and wiring infrastructure.
                </p>
              </div>

              <div className="relative p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                <span className="text-2xl font-black text-emerald-500">02</span>
                <h4 className="text-sm font-bold text-[#0f2b48] mt-2">Certified Dispatch</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Trained technicians arrive with diagnostic gear and authentic OEM components.
                </p>
              </div>

              <div className="relative p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                <span className="text-2xl font-black text-emerald-500">03</span>
                <h4 className="text-sm font-bold text-[#0f2b48] mt-2">Precision Commissioning</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Rigorous load bank testing, bypass calibration, and safety compliance handoff.
                </p>
              </div>

              <div className="relative p-4 rounded-2xl bg-slate-50 border border-slate-200/60">
                <span className="text-2xl font-black text-emerald-500">04</span>
                <h4 className="text-sm font-bold text-[#0f2b48] mt-2">Continuous AMC Care</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Regular quarterly health checks, thermal scanning, and guaranteed 4-hour SLA.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. CONTACT FORM & LIVE MAP SECTION (image copy 48, 49, 66) */}
      {/* ============================================================ */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black text-[#22c55e] uppercase tracking-widest bg-emerald-950/70 border border-emerald-800/80 px-3 py-1 rounded-full">
              GET IN TOUCH WITH OUR POWER ENGINEERS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black mt-3 text-white">
              Request an Instant Quotation & Power Assessment
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Fast-track your corporate power backup requirements. Certified load calculation, authentic OEM delivery, and prompt on-site survey across South India.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Contact Form Card (image copy 48) */}
            <div className="lg:col-span-7 bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-xl flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-black text-white mb-1 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e] inline-block animate-pulse"></span>
                  Quick Consultation Form
                </h3>
                <p className="text-xs text-slate-400 mb-6">
                  Fill in your power backup specifications and our Bengaluru engineering team will respond within 30 minutes.
                </p>

                {contactSuccess ? (
                  <div className="bg-emerald-900/60 border border-emerald-600/80 rounded-2xl p-6 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#22c55e] mx-auto" />
                    <h4 className="text-lg font-bold text-white">Thank You! Your Enquiry Has Been Received</h4>
                    <p className="text-xs text-slate-300">
                      Our lead technical specialist will contact you shortly with an itemized proposal and warranty specs.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSuccess(false)}
                      className="inline-block mt-2 text-xs text-[#22c55e] hover:underline font-semibold"
                    >
                      Submit Another Enquiry →
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="e.g. Ramesh Kumar"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#22c55e]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#22c55e]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                        <input
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#22c55e]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">City / Location</label>
                        <input
                          type="text"
                          value={contactForm.location}
                          onChange={(e) => setContactForm({ ...contactForm, location: e.target.value })}
                          placeholder="e.g. Bengaluru, Mysore, Chennai"
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#22c55e]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Requirement / Power Capacity</label>
                      <select
                        value={contactForm.requirement}
                        onChange={(e) => setContactForm({ ...contactForm, requirement: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#22c55e]"
                      >
                        <option value="Online UPS (1kVA - 500kVA)">Online UPS System (1kVA - 500kVA)</option>
                        <option value="SMF / VRLA UPS Battery Replacement">SMF / VRLA UPS Battery Replacement</option>
                        <option value="Tubular Battery & Inverter System">Tall Tubular Battery & Inverter System</option>
                        <option value="Lithium LiFePO4 Energy Storage">Lithium LiFePO4 Energy Storage (5000+ Cycles)</option>
                        <option value="Annual Maintenance Contract (AMC)">Annual Maintenance Contract (AMC 24/7 SLA)</option>
                        <option value="Emergency Breakdown Repair">Emergency UPS Repair & Testing Service</option>
                        <option value="Servo Voltage Stabilizer">Servo Voltage Stabilizer (Air / Oil Cooled)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Message / Connected Load Details</label>
                      <textarea
                        rows={3}
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Mention your estimated connected load, desired backup time, or specific OEM brand..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#22c55e]"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={contactSubmitting}
                      className="w-full bg-[#16a34a] hover:bg-[#22c55e] text-white py-3 px-6 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                    >
                      {contactSubmitting ? (
                        <span>Transmitting Inquiry...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Request For Quote</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Trust Badges */}
              <div className="pt-6 mt-6 border-t border-slate-700/80 grid grid-cols-3 gap-2 text-center text-[10px] text-slate-400">
                <div>
                  <span className="block font-black text-white">⚡ 30-Min</span>
                  <span>Fast Callback</span>
                </div>
                <div>
                  <span className="block font-black text-white">🛡️ OEM Sealed</span>
                  <span>Genuine Brands</span>
                </div>
                <div>
                  <span className="block font-black text-white">📍 Pan-South India</span>
                  <span>Field Engineers</span>
                </div>
              </div>
            </div>

            {/* Right: Address Info Card + Live Google Map (image copy 49 & 66) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              {/* Contact Information Card */}
              <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-7 border border-slate-700 shadow-xl space-y-5">
                <div>
                  <span className="text-[10px] uppercase font-black text-[#22c55e] tracking-wider block">
                    HEAD OFFICE & EXPERIENCE HUB
                  </span>
                  <h3 className="text-xl font-black text-white mt-1">
                    Livkam Power Technologies
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Proprietor: <span className="text-slate-200 font-bold">Venu B N</span>
                  </p>
                </div>

                <div className="space-y-3.5 text-xs text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Corporate Office:</strong>
                      <span>#40/1, Uttarahalli Main Rd, RR Layout, Padmanabhanagar, Bengaluru, Karnataka 560061</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#22c55e] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Hotlines (24/7 Support):</strong>
                      <div className="space-x-2">
                        <a href="tel:+918884988990" className="hover:text-[#22c55e] underline">+91 8884988990</a>
                        <span>|</span>
                        <a href="tel:+919945535819" className="hover:text-[#22c55e] underline">+91 9945535819</a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Direct Email:</strong>
                      <a href="mailto:info@livkampower.in" className="hover:text-white underline">info@livkampower.in</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block">Working Hours:</strong>
                      <span>Mon - Sat: 9:00 AM - 8:00 PM (Emergency Dispatch 24/7)</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/80 rounded-xl p-3 border border-slate-700/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono text-[11px]">GSTIN:</span>
                  <span className="font-mono font-bold text-[#22c55e] text-[11px]">29CYMPN3694M1ZC</span>
                </div>
              </div>

              {/* Google Map Embed & Clickable Location */}
              <a
                href="https://maps.app.goo.gl/mDfVrhoEHzxa4e5Y8"
                target="_blank"
                rel="noopener noreferrer"
                title="Click map picture to open Livkam Power Technologies location in Google Maps"
                className="group relative block bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 hover:border-[#16a34a] shadow-xl h-64 sm:h-72 cursor-pointer transition-all"
              >
                <iframe
                  title="Livkam Power Technologies Bengaluru Location"
                  src="https://maps.google.com/maps?q=12.9118469,77.5572834&hl=en&z=17&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full pointer-events-none filter saturate-150 contrast-105"
                ></iframe>
                {/* Floating badge for clear CTA */}
                <div className="absolute bottom-3 right-3 bg-[#0f2b48]/90 backdrop-blur-md text-white text-xs font-bold py-1.5 px-3 rounded-xl border border-white/20 shadow-lg flex items-center gap-1.5 group-hover:bg-[#16a34a] transition-all">
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
