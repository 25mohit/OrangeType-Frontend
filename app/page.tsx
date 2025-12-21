import DemoWindow from "./components/ControllerSection";
import FeaturesSelector from "./components/Utils/FeaturesSelector/FeaturesSelector";
import TutorialFlow from "./Layout/TutorialFlow/TutorialFlow";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* <TutorialFlow /> */}
      {/* <DemoWindow /> */}
      <FeaturesSelector />
    </div>
  );
}
