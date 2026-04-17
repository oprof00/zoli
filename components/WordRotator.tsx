"use client";

import { useState, useEffect } from 'react';

const words = ["Megoldások", "Eredmények", "Fejlesztések", "Sikerek", "Technológia", "Kiválóság", "Partnerség", "Növekedés", "Jövő"];

export default function WordRotator() {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % words.length);
        setIsVisible(true);
      }, 500);

    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="inline-block min-w-[200px] overflow-hidden align-bottom">
      <span
        className={`inline-block transition-all duration-500 ease-in-out transform ${
          isVisible 
            ? 'opacity-100 translate-x-0' 
            : 'opacity-0 translate-x-8'
        } text-[#00bcd4] font-bold`}
      >
        {words[index]}
      </span>
    </span>
  );
}