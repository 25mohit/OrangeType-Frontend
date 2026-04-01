import type { Metadata } from "next";
import PageLayout from "@/app/Layout/PageLayout";
import PracticeKeyboard from "./component/PracticeKeyboard";
import { AnimatePresence } from "framer-motion";
import LoginPopup from "../test-result/components/LoginPopup";

export const metadata: Metadata = {
  title: "Practice Keyboard",
  description:
    "Interactive dark-mode keyboard practice page that highlights pressed alphabet keys and shows typed letters in real time.",
  alternates: {
    canonical: "https://orangetype.in/practice",
  },
};

export default function PracticePage() {
  return (
    <PageLayout>
      {/* ✅ SEO Content (hidden but readable by Google) */}
      <section className="sr-only">
        <h1>Typing Practice Tool</h1>
        <p>
          Practice typing online with OrangeType using an interactive keyboard.
          Improve your typing speed, accuracy, and consistency with real-time feedback.
          This typing practice tool helps users learn faster and track their performance effectively.
        </p>
        <p>
          Whether you are a beginner learning the basics of keyboard placement or an advanced
          user aiming to boost your typing speed and accuracy, this typing practice page offers
          a seamless experience. It provides instant visual feedback, enabling you to identify
          mistakes and correct them quickly without interrupting your flow.
        </p>
      </section>
      <PracticeKeyboard />
    </PageLayout>
  );
}
