'use client'
import TypingPractice from "./components/TypingPractice/TypingPractice";
import FeaturesSelector from "./components/Utils/FeaturesSelector/FeaturesSelector";

export default function Home() {
 
  return (
    <div className="flex flex-col items-center">
      <FeaturesSelector />
      <TypingPractice />
    </div>
  );
}
