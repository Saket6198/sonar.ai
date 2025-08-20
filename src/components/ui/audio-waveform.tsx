"use client";
import React, { useState, useEffect } from "react";

const PulsatingWaveform = ({
  className = "",
  barCount = 40,
  height = "80px",
}) => {
  const [isClient, setIsClient] = useState(false);
  const [barData, setBarData] = useState<
    Array<{
      baseHeight: number;
      animationDelay: number;
      animationDuration: number;
    }>
  >([]);

  useEffect(() => {
    setIsClient(true);
    const data = Array.from({ length: barCount }).map((_, index) => ({
      baseHeight: Math.random() * 0.6 + 0.2,
      animationDelay: Math.random() * 2,
      animationDuration: 0.8 + Math.random() * 0.4,
    }));
    setBarData(data);
  }, [barCount]);

  if (!isClient) {
    return (
      <div
        className={`flex items-end justify-center space-x-1 ${className}`}
        style={{ height }}
      >
        {Array.from({ length: barCount }).map((_, index) => (
          <div
            key={index}
            className="bg-primary rounded-full opacity-70"
            style={{
              width: "3px",
              height: "40%",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`flex items-end justify-center space-x-1 ${className}`}
      style={{ height }}
    >
      {barData.map((bar, index) => {
        return (
          <div
            key={index}
            className="bg-primary rounded-full opacity-70"
            style={{
              width: "3px",
              height: `${bar.baseHeight * 100}%`,
              animation: `pulse-wave ${bar.animationDuration}s ease-in-out infinite`,
              animationDelay: `${bar.animationDelay}s`,
            }}
          />
        );
      })}

      <style jsx>{`
        @keyframes pulse-wave {
          0%,
          100% {
            transform: scaleY(1);
            opacity: 0.7;
          }
          50% {
            transform: scaleY(1.8);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default PulsatingWaveform;
