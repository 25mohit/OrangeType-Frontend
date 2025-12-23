import { Metadata } from "next";
import WriteToUsForm from './component/WriteToUsForm'

export const metadata: Metadata = {
  title: "Write to Us",
  description:
    "Contact OrangeType for feedback, support or business inquiries. We’d love to hear from you.",
  openGraph: {
    title: "Contact OrangeType",
    description:
      "Have questions or feedback? Write to the OrangeType team.",
    url: "https://orangetype.in/write-us",
    siteName: "OrangeType",
  },
};

const WriteUs = () => {

  return (
    <WriteToUsForm />
  )
}

export default WriteUs