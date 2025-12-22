'use client'
import SuccessScreen from "./components/TypingPractice/components/SuccessScreen";
import TypingPractice from "./components/TypingPractice/TypingPractice";
import FeaturesSelector from "./components/Utils/FeaturesSelector/FeaturesSelector";

export default function Home() {
 
  return (
    <div>
      {/* <FeaturesSelector />
      <TypingPractice /> */}
      <SuccessScreen />
    </div>
  );
}
