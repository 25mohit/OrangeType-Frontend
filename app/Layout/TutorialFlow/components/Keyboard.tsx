'use client'
import React, { useEffect, useState } from "react";
import { KEYBOARD_LAYOUT } from "./keyboardLayout";

const Keyboard: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  // useEffect(() => {
  //   const handleKeyDown = (e: KeyboardEvent) => {
  //     const key = e.key.toLowerCase();
  //     setActiveKey(key === " " ? "space" : key);
  //   };

  //   const handleKeyUp = () => {
  //     setActiveKey(null);
  //   };

  //   window.addEventListener("keydown", handleKeyDown);
  //   window.addEventListener("keyup", handleKeyUp);

  //   return () => {
  //     window.removeEventListener("keydown", handleKeyDown);
  //     window.removeEventListener("keyup", handleKeyUp);
  //   };
  // }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      {KEYBOARD_LAYOUT.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-3">
          {row.map((key) => {
            const isActive = activeKey === key;

            return (
              <div
                key={key}
                className={`
                  flex items-center justify-center
                  h-16
                  ${key === "space" ? "w-64" : "w-16"}
                  rounded-lg
                  bg-gray-800 text-white
                  font-medium select-none
                  transition-all duration-150
                  ${isActive
                    ? "bg-orange-500 text-black scale-110 shadow-[0_0_15px_rgba(249,115,22,0.7)]"
                    : ""}
                `}
              >
                {key === "space" ? "Space" : key.toUpperCase()}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default Keyboard;
