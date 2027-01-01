import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, ChevronDown, VolumeX, Volume2, X } from 'lucide-react';

interface HeroVideoProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export const HeroVideo: React.FC<HeroVideoProps> = ({ onExploreMenu, onOrderNow }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [isVideoReady, setIsVideoReady] = useState<boolean>(false);
  const [showSoundToast, setShowSoundToast] = useState<boolean>(false);

  // Fade in sound indicator toast after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSoundToast(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Check system preference for reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Guarantee autoplay and media attribute initialization
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Explicitly set DOM attributes and properties for browser compliance
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('autoplay', '');
    video.setAttribute('loop', '');

    const handleReady = () => {
      setIsVideoReady(true);
      if (!prefersReducedMotion) {
        video
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.warn('Autoplay waiting for user gesture:', err);
            setIsPlaying(false);
          });
      }
    };

    if (video.readyState >= 2) {
      handleReady();
    } else {
      video.addEventListener('loadeddata', handleReady);
      video.addEventListener('canplay', handleReady);
    }

    return () => {
      video.removeEventListener('loadeddata', handleReady);
      video.removeEventListener('canplay', handleReady);
    };
  }, [prefersReducedMotion]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn('Playback error:', err);
        });
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
    setShowSoundToast(false);
  };

  return (
    <section
      id="hero-video-container"
      className="relative w-full h-[92vh] sm:h-screen min-h-[620px] flex items-center justify-center overflow-hidden bg-[#2B170E]"
      style={{
        minHeight: '620px',
        height: '92vh',
        backgroundColor: '#2B170E',
      }}
    >
      {/* Video Background Container - Defined height, fallback background color, explicit z-0 */}
      <div
        className="absolute inset-0 w-full h-full min-h-[620px] z-0 overflow-hidden bg-[#2B170E]"
        style={{
          width: '100%',
          height: '100%',
          minHeight: '620px',
          backgroundColor: '#2B170E',
          zIndex: 0,
        }}
      >
        <video
          ref={videoRef}
          src="/videos/bakery-hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/videos/bakery-cream-poster.jpg"
          onPlaying={() => setIsPlaying(true)}
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{
            zIndex: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'none',
            WebkitFilter: 'none',
            opacity: 1,
          }}
        >
          <source src="/videos/bakery-hero.mp4" type="video/mp4" />
          <source src="/assets/aistudio/Bakery_food_scenes_commercial_20261021122611_206fb0c3.mp4" type="video/mp4" />
          {/* High-quality static poster fallback image matching brand's ivory/cream aesthetic */}
          <img
            src="/videos/bakery-cream-poster.jpg"
            alt="Crème & Crumb artisan bakery interior with ivory walls and handcrafted bakes"
            className="w-full h-full object-cover"
            style={{ filter: 'none' }}
          />
        </video>

        {/* Subtle, translucent overlay for text contrast - NO heavy darkness, NO CSS filters */}
        <div
          className="absolute inset-0 z-[1] bg-gradient-to-t from-black/65 via-black/20 to-black/30 pointer-events-none"
          style={{
            zIndex: 1,
            filter: 'none',
            WebkitFilter: 'none',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content - High contrast typography with z-10 */}
      <div
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16 flex flex-col items-center"
        style={{ zIndex: 10 }}
      >
        {/* Kicker: ARTISAN BAKERY */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="h-px w-8 sm:w-12 bg-[#F3D082]" />
          <p className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#F3D082] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            ARTISAN BAKERY
          </p>
          <span className="h-px w-8 sm:w-12 bg-[#F3D082]" />
        </motion.div>

        {/* Headline: Crème & Crumb */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal text-[#FAF6F0] tracking-tight leading-[1.05] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] mb-4"
          style={{ textWrap: 'balance' }}
        >
          Crème & Crumb
        </motion.h1>

        {/* Tagline: Freshly Baked. Beautifully Made. */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif italic text-xl sm:text-2xl md:text-3xl text-[#FAF6F0] tracking-wide font-light max-w-2xl mb-8 sm:mb-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
        >
          Freshly Baked. Beautifully Made.
        </motion.p>

        {/* Action Buttons: Explore Our Menu & Order Now */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md sm:max-w-none"
        >
          {/* Button: Explore Our Menu */}
          <button
            onClick={onExploreMenu}
            className="w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#FAF6F0] bg-black/35 hover:bg-black/55 backdrop-blur-sm border-2 border-[#FAF6F0] rounded-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg"
          >
            Explore Our Menu
          </button>

          {/* Button: Order Now */}
          <button
            onClick={onOrderNow}
            className="w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#1B0D07] bg-[#C59B27] hover:bg-[#D4A373] rounded-sm shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            Order Now
          </button>
        </motion.div>

        {/* Artisan Trust Markers */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-[#FAF6F0] font-medium tracking-wider drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
        >
          <span>48h Wild Fermentation</span>
          <span aria-hidden="true" className="text-[#F3D082]">·</span>
          <span>Normandy AOP Butter</span>
          <span aria-hidden="true" className="text-[#F3D082]">·</span>
          <span>Stoneground Flours</span>
        </motion.div>
      </div>

      {/* Subtle Toast Indicator fading in after 3 seconds - z-20 */}
      <AnimatePresence>
        {showSoundToast && isMuted && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-16 right-5 sm:bottom-20 sm:right-8 z-20 flex items-center gap-2 pl-3.5 pr-2.5 py-1.5 rounded-full bg-[#1B0D07]/90 text-[#FAF6F0] backdrop-blur-md border border-[#D4A373]/40 shadow-xl max-w-[280px] sm:max-w-xs"
            style={{ zIndex: 20 }}
          >
            <span className="text-[#F3D082] text-xs">✨</span>
            <button
              type="button"
              onClick={() => {
                toggleMute();
                setShowSoundToast(false);
              }}
              className="text-left text-[11px] text-[#FAF6F0]/90 hover:text-[#F3D082] transition-colors cursor-pointer leading-tight"
            >
              Click the sound icon to hear ambient bakery noises
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowSoundToast(false);
              }}
              aria-label="Dismiss sound hint"
              className="p-1 text-[#FAF6F0]/50 hover:text-[#FAF6F0] transition-colors rounded-full shrink-0 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Small, Elegant Volume Icon Button for Ambient Bakery Sounds - z-20 */}
      <div
        className="absolute bottom-5 right-5 sm:bottom-7 sm:right-8 z-20 flex items-center gap-2.5"
        style={{ zIndex: 20 }}
      >
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute ambient bakery sounds" : "Mute ambient bakery sounds"}
          className={`group relative flex items-center gap-2 px-3 py-2 rounded-full backdrop-blur-md border transition-all duration-300 shadow-lg cursor-pointer ${
            isMuted
              ? 'bg-[#1B0D07]/65 hover:bg-[#1B0D07]/85 text-[#FAF6F0] border-[#D4A373]/30 hover:border-[#F3D082]'
              : 'bg-[#C59B27] hover:bg-[#D4A373] text-[#1B0D07] border-white/50 shadow-[#C59B27]/40 shadow-md'
          }`}
          title={isMuted ? "Unmute ambient bakery audio" : "Mute audio"}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-[#FAF6F0] group-hover:text-[#F3D082] transition-colors" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#1B0D07] animate-pulse" />
          )}

          <span className="text-[11px] font-medium tracking-wide">
            {isMuted ? 'Ambient Audio' : 'Playing Sounds'}
          </span>
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          className="p-2 sm:p-2.5 rounded-full bg-[#1B0D07]/60 hover:bg-[#1B0D07]/85 text-[#FAF6F0]/85 hover:text-[#F3D082] backdrop-blur-md border border-[#D4A373]/30 transition-all shadow-md cursor-pointer"
          title={isPlaying ? 'Pause video' : 'Play video'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Small, Elegant 'Scroll to Explore' Arrow Animation - z-20 */}
      <button
        onClick={onExploreMenu}
        aria-label="Scroll to explore bakery menu"
        className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[#FAF6F0] hover:text-[#F3D082] transition-colors cursor-pointer group select-none"
        style={{ zIndex: 20 }}
      >
        <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-medium text-[#FAF6F0]/90 group-hover:text-[#F3D082] transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
          Scroll to explore
        </span>
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 5, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.8,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="flex flex-col items-center text-[#F3D082] group-hover:text-white transition-colors drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
        >
          <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
        </motion.div>
      </button>
    </section>
  );
};
