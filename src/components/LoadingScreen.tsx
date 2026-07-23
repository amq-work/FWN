import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [currentFrame, setCurrentFrame] = useState<number>(1);
  const [isFrameSequenceStopped, setIsFrameSequenceStopped] = useState<boolean>(false);
  const [showLogoPhase, setShowLogoPhase] = useState<boolean>(false);
  const [isReadyToPlay, setIsReadyToPlay] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const overlayScrimRef = useRef<HTMLDivElement>(null);

  // 1. Preload frame images & logo image into browser cache
  useEffect(() => {
    let isMounted = true;

    // Preload all 12 frame images (unzipped from loading-bg archive)
    for (let i = 1; i <= 12; i++) {
      const img = new Image();
      img.src = `/loading/${i}.png`;
    }

    // Preload logo image
    const logoImg = new Image();
    logoImg.src = '/FWN_loading.png';
    logoImg.onerror = () => {
      logoImg.src = '/FWN-loading.png';
    };

    // Trigger frame playback quickly (after 200ms)
    const playTimer = setTimeout(() => {
      if (isMounted) {
        setIsReadyToPlay(true);
      }
    }, 200);

    return () => {
      isMounted = false;
      clearTimeout(playTimer);
    };
  }, []);

  // 2. Play Frame 1 through Frame 12 at 320ms per frame
  useEffect(() => {
    if (!isReadyToPlay || isFrameSequenceStopped) return;

    const interval = setInterval(() => {
      setCurrentFrame((prev) => {
        if (prev < 12) {
          return prev + 1;
        } else {
          // Reached Frame 12 (final frame). Stop the sequence.
          clearInterval(interval);
          setIsFrameSequenceStopped(true);
          return 12;
        }
      });
    }, 320); // 0.32 seconds per frame transition

    return () => clearInterval(interval);
  }, [isReadyToPlay, isFrameSequenceStopped]);

  // 3. Wait 200ms after Frame 12 finishes, then trigger Logo Phase
  useEffect(() => {
    if (!isFrameSequenceStopped) return;

    const delayTimer = setTimeout(() => {
      setShowLogoPhase(true);
    }, 200);

    return () => clearTimeout(delayTimer);
  }, [isFrameSequenceStopped]);

  // 4. Animate logo & SVG ring loader with GSAP during Logo Phase
  useEffect(() => {
    if (!showLogoPhase) return;

    const ctx = gsap.context(() => {
      // Fade in the dark background scrim smoothly
      gsap.fromTo(
        overlayScrimRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power2.out' }
      );

      // Scale and fade in logo container
      gsap.fromTo(
        logoContainerRef.current,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.4)' }
      );

      // Slide up and fade in main text label
      gsap.fromTo(
        textRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, delay: 0.3, ease: 'power2.out' }
      );

      // Draw the SVG loading circle stroke
      if (ringRef.current) {
        const circumference = 2 * Math.PI * 90; // ~565.48
        gsap.fromTo(
          ringRef.current,
          { strokeDashoffset: circumference },
          {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: 'sine.inOut',
          }
        );

        // Continuous slow rotation for ring container
        gsap.to(ringRef.current.parentElement, {
          rotation: 360,
          duration: 6,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }

      // Complete loading screen after logo phase
      gsap.delayedCall(2.6, () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete: () => {
            onComplete();
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [showLogoPhase, onComplete]);

  return (
    <div
      ref={containerRef}
      id="fwn-loading-overlay"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black overflow-hidden select-none"
      style={{ touchAction: 'none' }}
    >
      {/* Background Frame Sequence Playback */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-black">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((frameNum) => {
          const isVisible = currentFrame === frameNum;
          const isPrevious = currentFrame > 1 && currentFrame - 1 === frameNum;

          return (
            <div
              key={frameNum}
              className="absolute inset-0 w-full h-full transition-opacity duration-300 ease-in-out pointer-events-none"
              style={{
                opacity: isVisible ? 1 : isPrevious ? 0.5 : 0,
                zIndex: isVisible ? 10 : isPrevious ? 5 : 1,
              }}
            >
              <img
                src={`/loading/${frameNum}.png`}
                alt={`Impact Frame ${frameNum}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.includes('.png')) {
                    target.src = `/loading/${frameNum}.webp`;
                  } else if (target.src.includes('.webp')) {
                    target.src = `/loading/${frameNum}.jpg`;
                  }
                }}
                referrerPolicy="no-referrer"
              />
            </div>
          );
        })}
      </div>

      {/* Dark semi-transparent scrim that fades in during Logo Phase */}
      <div
        ref={overlayScrimRef}
        className="absolute inset-0 z-20 bg-neutral-950/80 backdrop-blur-[4px] pointer-events-none transition-opacity duration-500"
        style={{ opacity: showLogoPhase ? 1 : 0 }}
      />

      {/* GSAP Logo & Circular Loader */}
      {showLogoPhase && (
        <div
          ref={logoContainerRef}
          className="relative z-30 flex flex-col items-center"
        >
          {/* Custom SVG Progress Ring surrounding the transparent logo */}
          <div className="relative flex items-center justify-center w-64 h-64 md:w-72 md:h-72">
            {/* Circular Progress Path */}
            <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 200 200">
              {/* Light track in background */}
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="rgba(255, 241, 224, 0.15)"
                strokeWidth="1.5"
              />
              {/* Animating Cream Outline */}
              <circle
                ref={ringRef}
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="#fff1e0"
                strokeWidth="2"
                strokeDasharray="565.48"
                strokeDashoffset="565.48"
                strokeLinecap="round"
              />
            </svg>

            {/* Transparent FWN Logo centered in the ring */}
            <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center z-10 p-2">
              <img
                src="/FWN_loading.png"
                alt="Falah Welfare Network Logo"
                className="max-w-full max-h-full object-contain filter drop-shadow-md"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.includes('/FWN_loading.png')) {
                    target.src = '/loading/FWN_loading.png';
                  } else if (target.src.includes('/loading/FWN_loading.png')) {
                    target.src = '/FWN_loading.webp';
                  }
                }}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Text labels below the circular loader */}
          <div className="mt-8 text-center px-4">
            <h2
              ref={textRef}
              className="font-serif text-3xl md:text-4xl text-white font-bold tracking-wider mb-2 select-none"
            >
              Loading Humanity
            </h2>
          </div>
        </div>
      )}
    </div>
  );
}

