import { Metadata } from "next";
import LoginUI from "./component/LoginUI"

const isP = process.env.NEXT_PUBLIC_ENV === 'production'

export const metadata: Metadata = {
  title: "Sign In",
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
    title: "Sign In",
    description:
      "Access your OrangeType account and continue improving your typing speed.",
    url: "https://orangetype.in/login",
    siteName: "OrangeType",
    type: "website",
  },
};
const Login = () => {

  return (
    <>
      <section className="sr-only">
        <h1>Login to OrangeType</h1>
        <p>
          Sign in to your OrangeType account to continue typing practice,
          track your typing speed, accuracy, and performance.
        </p>
      </section>
      <LoginUI />
    </>
  )
}

export default Login