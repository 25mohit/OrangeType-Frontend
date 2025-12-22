import Lottie from "lottie-react";
import apiLoading from "@/app/assets/lotties/api-loading.json";

const ApiWaitLoader = () => {
    return (
        <Lottie
            animationData={apiLoading}
            loop
            autoplay
            className="w-50 h-50 my-15"
        />
    )
}

export default ApiWaitLoader