import React, { useState, useEffect, useRef } from 'react';

interface SyncedStatItemProps {
  end: number;
  label: string;
  duration?: number;
  borderLeft?: boolean;
  start?: boolean;
}

function SyncedStatItem({ end, label, duration = 2200, borderLeft = false, start = true }: SyncedStatItemProps) {
  const [count, setCount] = useState<number>(0);
  const [typedText, setTypedText] = useState<string>('');
  const [isDone, setIsDone] = useState<boolean>(false);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!start || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    if (typeof window === 'undefined') return;

    let animationFrameId: number;
    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);

      // Synchronized progression for both count-up and typewriter
      const currentCount = Math.floor(progress * end);
      const charCount = Math.floor(progress * label.length);

      setCount(currentCount);
      setTypedText(label.slice(0, charCount));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(end);
        setTypedText(label);
        setIsDone(true);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [start, end, label, duration]);

  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <div
      className={`flex flex-col items-center justify-center px-2 ${
        borderLeft ? 'border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0' : ''
      }`}
    >
      {/* Number in its position */}
      <div className="font-mono text-3xl sm:text-4xl font-black text-white tracking-tight tabular-nums">
        {formatNumber(count)}
      </div>

      {/* Heading moved below the number with synchronized typewriter animation */}
      <h4 className="font-overpass text-base sm:text-lg font-bold text-[#c00000] tracking-wide mt-3 text-center min-h-[1.75rem] flex items-center justify-center">
        <span>{typedText}</span>
        {!isDone && (
          <span className="inline-block w-[2px] h-4 ml-1 bg-[#c00000] animate-pulse" />
        )}
      </h4>
    </div>
  );
}

interface HeroCountdownStatsProps {
  start?: boolean;
  onDonateClick?: (initiative: string) => void;
  onVolunteerClick?: () => void;
}

export default function HeroCountdownStats({ start = true, onDonateClick, onVolunteerClick }: HeroCountdownStatsProps) {
  return (
    <div className="w-full max-w-5xl mx-auto mt-12 md:mt-16 px-4 z-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 text-center pt-4 md:pt-6">
        {/* Stat 1: Families Served */}
        <SyncedStatItem end={52195} label="Families Served" duration={2200} start={start} />

        {/* Stat 2: Deep-Bore Wells Installed */}
        <SyncedStatItem end={1280} label="Deep-Bore Wells Installed" duration={2200} borderLeft start={start} />

        {/* Stat 3: Active Registered Volunteers */}
        <SyncedStatItem end={4850} label="Active Registered Volunteers" duration={2200} borderLeft start={start} />
      </div>
    </div>
  );
}

