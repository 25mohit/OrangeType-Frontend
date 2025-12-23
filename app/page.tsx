'use client'
import SuccessScreen from "./components/TypingPractice/components/SuccessScreen";
import TypingPractice from "./components/TypingPractice/TypingPractice";
import FeaturesSelector from "./components/Utils/FeaturesSelector/FeaturesSelector";

export default function Home() {
 
  return (
    <div className="h-[calc(100vh-10rem)]">
      <FeaturesSelector />
      <TypingPractice />
      {/* <SuccessScreen /> */}
    </div>
  );
}
