import { Metadata } from "next";
import SignUpUI from './component/SignUpUI'

export const metadata: Metadata = {
    title: "Sign Up for OrangeType – Free Typing Practice",
    description:
        "Create a free OrangeType account to practice typing, track WPM, accuracy and improve your typing skills.",
    keywords: [
        "orangetype signup",
        "orangetype register",
        "create orangetype account",
    ],
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        title: "Sign Up for OrangeType",
        description:
            "Join OrangeType for free and start improving your typing speed and accuracy today.",
        url: "https://orangetype.in/signup",
        siteName: "OrangeType",
        type: "website",
    },
};

const SignUp = () => {

    return (
        <SignUpUI />
    )
}

export default SignUp