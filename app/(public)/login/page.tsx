import { Metadata } from "next";
import LoginUI from "./component/LoginUI"

const isP = process.env.NEXT_PUBLIC_ENV === 'production'

export const metadata: Metadata = {
  title: "Sign In to OrangeType",
  description:
    "Sign in to your OrangeType account to continue typing practice, track progress, and improve your speed.",
  keywords: [
    "orangetype login",
    "orangetype sign in",
    "orangetype account login",
  ],
  alternates: {
    canonical: 'https://orangetype.in/login',
  },
  robots: {
    index: isP,
    follow: isP,
  },
  openGraph: {
    title: "Sign In to OrangeType",
    description:
      "Access your OrangeType account and continue improving your typing speed.",
    url: "https://orangetype.in/signin",
    siteName: "OrangeType",
    type: "website",
  },
};
const Login = () => {

  return (
    <LoginUI />
  )
}

export default Login