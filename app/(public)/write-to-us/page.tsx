import { Metadata } from "next";
import WriteToUsForm from './component/WriteToUsForm'

const isP = process.env.NEXT_PUBLIC_ENV === 'production'

export const metadata: Metadata = {
  metadataBase: new URL('https://orangetype.in'),

  title: 'Contact Us',
  description:
    "Contact OrangeType for feedback, support, or business inquiries. We'd love to hear from you.",

  creator: 'OrangeType',

  robots: {
    index: isP,
    follow: isP,
    nocache: !isP,
  },

  alternates: {
    canonical: '/write-to-us',
  },

  openGraph: {
    title: 'Contact Us',
    description:
      'Have questions, feedback, or suggestions? Write to the OrangeType team.',
    url: 'https://orangetype.in/write-to-us',
    siteName: 'OrangeType',
    type: 'website',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'OrangeType - Contact & Support',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us',
    description:
      'Reach out to OrangeType for support, feedback, or collaboration.',
    images: ['/og-default.png'],
  },
}

const WriteUs = () => {

  return (
    <>
      <section className="sr-only">
        <h1>Contact OrangeType</h1>
        <p>
          Contact the OrangeType team for support, feedback, or business inquiries.
          We are here to help improve your typing experience.
        </p>
      </section>
      <WriteToUsForm />
    </>
  )
}

export default WriteUs