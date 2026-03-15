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
      <section className="py-5">
        <PracticeKeyboard />
      </section>
    </PageLayout>
  );
}
