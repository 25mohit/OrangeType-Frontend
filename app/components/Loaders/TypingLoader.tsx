import Lottie from "lottie-react";
import typingLoader from "@/app/assets/lotties/typing-loader.json";

const TypingLoader = () => {
    return <Lottie
        animationData={typingLoader}
        loop
        autoplay
        className="w-50 h-50"
    />
}

export default TypingLoader;