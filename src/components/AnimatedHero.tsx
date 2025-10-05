import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

export function AnimatedHero() {
  const [currentWord, setCurrentWord] = useState('');
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    const sequence = [
      { word: 'WE', delay: 0 },
      { word: 'WE CREATE', delay: 300 },
      { word: 'WE CREATE PORTFOLIOS', delay: 300 },
      { word: 'WE CREATE COMMUNITIES', delay: 100 },
      { word: 'WE CREATE RESTAURANTS', delay: 100 },
      { word: 'WE CREATE BLOGS', delay: 100 },
      { word: 'WE CREATE COMMUNITIES', delay: 100 },
      { word: 'WE CREATE ENTREPRENEURS', delay: 100 },
      { word: 'WE CREATE EVERYONE', delay: 100 }
    ];

    let timeoutId: number;
    let currentIndex = 0;

    const animate = () => {
      if (currentIndex < sequence.length) {
        timeoutId = setTimeout(() => {
          setCurrentWord(sequence[currentIndex].word);
          currentIndex++;
          animate();
        }, sequence[currentIndex].delay) as unknown as number;
      } else {
        setAnimationComplete(true);
      }
    };

    animate();

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="relative">
      <div className={`transition-opacity duration-500 ${animationComplete ? 'opacity-100' : 'opacity-0'}`}>
        <h1 className="font-black text-6xl sm:text-7xl lg:text-8xl text-white tracking-tight leading-none mb-8 flex items-center gap-4" style={{ fontFamily: 'Arial Black, sans-serif', textTransform: 'uppercase' }}>
          {currentWord}
          {animationComplete && <Star className="w-12 h-12 fill-white text-white" />}
        </h1>
      </div>
    </div>
  );
}
