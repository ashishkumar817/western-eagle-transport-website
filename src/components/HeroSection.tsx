import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";

// ============================================
// HERO IMAGE PATH - Add your image to public/assets/
// ============================================
const heroImages = [
  { src: "/assets/hero-bg.webp", mobilePosition: "70%" },
  { src: "/assets/equipment/blog1.webp", mobilePosition: "22%" },
  { src: "/assets/services/leasing-machineries.webp", mobilePosition: "38%" },
  { src: "/assets/gallery/gallery-4.webp", mobilePosition: "30%" },
  { src: "/assets/services/logistics-support.webp", mobilePosition: "68%" },
];

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroImages.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + heroImages.length) % heroImages.length);
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroImages.length);
  };

  return (
    <section
  id="home"
  className="relative min-h-[100svh] flex items-center justify-center pt-16 sm:pt-20"
>

      {/* Background photo carousel */}
      <div
        className="absolute inset-0"
        role="region"
        aria-label="Western Eagle equipment photos"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false);
        }}
      >
        {heroImages.map(({ src, mobilePosition }, index) => (
          <img
            key={src}
            src={src}
            alt=""
            decoding="async"
            fetchPriority={index === 0 ? "high" : "auto"}
            style={{ "--mobile-object-position": `${mobilePosition} center` } as CSSProperties & { "--mobile-object-position": string }}
            className={`hero-carousel-image absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      
      {/* Gradient Overlay - works for both light and dark */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 dark:from-background/80 dark:via-background/60 dark:to-background" />

      {/* Content */}
      <div className="container-custom px-6 relative z-10 text-center py-12 md:py-20">
        <p className="text-white/80 md:text-white/60 text-xs md:text-base font-medium tracking-wide mb-2 md:mb-4 animate-fade-up">
          Western Eagle Transport LLC
        </p>
        
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white dark:text-foreground mb-3 md:mb-4 animate-fade-up delay-100 leading-tight">
          Heavy Equipment{" "}
          <span className="text-primary block md:inline">Rental Company</span>
        </h1>
        
<p className="text-white/75 md:text-white/60 text-xs md:text-sm mb-6 md:mb-10 animate-fade-up delay-300">
          Powering Projects with Reliable Machinery
        </p>
        
<p className="text-white/75 md:text-white/60 text-xs md:text-sm mb-6 md:mb-10 animate-fade-up delay-300">
          Serving UAE – Dubai – Abu Dhabi – Sharjah
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-up delay-400 pb-20 md:pb-0">
          <Button 
            size="lg" 
            className="btn-primary"
            onClick={() => document.getElementById('equipment')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Equipment
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-primary"
            onClick={() => {
  const el = document.getElementById("contact");
  if (el) {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}}

          >
            Get a Quote
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>

      {/* Carousel controls */}
      <div className="absolute bottom-8 left-8 z-20 hidden items-center gap-1 md:flex">
        <button
          type="button"
          onClick={showPreviousSlide}
          aria-label="Show previous hero photo"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/50 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center" role="group" aria-label="Choose hero photo">
          {heroImages.map(({ src }, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show hero photo ${index + 1}`}
              aria-current={index === activeSlide ? "true" : undefined}
              className="flex h-7 w-6 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className={`h-1.5 rounded-full transition-all ${index === activeSlide ? "w-4 bg-primary" : "w-1.5 bg-white/70 hover:bg-white"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={showNextSlide}
          aria-label="Show next hero photo"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/50 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
