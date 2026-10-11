import StaticPageShell from '@/app/components/StaticContent/StaticPageShell'
import { Metadata } from "next";
import Link from 'next/link';

const isP = process.env.NEXT_PUBLIC_ENV === 'production';

export const metadata: Metadata = {
  metadataBase: new URL('https://orangetype.in'),

  title: 'About Us',
  description:
    'Learn about OrangeType, our mission to help people improve typing speed and accuracy through modern, distraction-free typing practice tools.',
  keywords: [
    'About OrangeType',
    'typing practice platform',
    'online typing test',
    'typing speed improvement',
    'learn typing online',
  ],

  creator: 'OrangeType',

  robots: {
    index: isP,
    follow: isP,
  },

  alternates: {
    canonical: 'https://orangetype.in/about-us',
  },

  openGraph: {
    title: 'About OrangeType',
    description:
      'Discover the mission, vision, and story behind OrangeType — a modern online typing practice platform.',
    url: 'https://orangetype.in/about-us',
    siteName: 'OrangeType',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://orangetype.in/og-default.png',
        width: 1200,
        height: 630,
        alt: 'About OrangeType',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'About OrangeType',
    description:
      'Learn more about OrangeType and how we help users improve typing speed and accuracy.',
    images: ['https://orangetype.in/og-default.png'],
  },
};

const AboutUs = () => {
  return (
    <StaticPageShell
      title="About OrangeType"
      eyebrow="Our story"
      description="A modern typing practice platform designed to improve speed, accuracy, and confidence—one keystroke at a time."
      wide
    >
      <div className="space-y-16 sm:space-y-20">

        {/* WHO WE ARE */}
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Who We Are
            </h2>
            <p className="font-sans leading-7 text-secondary">
              We are passionate developers and productivity enthusiasts who
              believe that typing is a foundational skill for the digital world.
              Whether you're a student, professional, or creator, faster and
              more accurate typing gives you a real edge.
            </p>
            <p className="font-sans leading-7 text-secondary">
              OrangeType was built with a focus on clean design, meaningful
              analytics, and distraction-free practice.
            </p>
          </div>

          <div className="static-card p-7 sm:p-8">
            <ul className="space-y-4 font-sans text-secondary">
              <li>⚡ Performance-focused experience</li>
              <li>🎯 Accuracy-first training</li>
              <li>📊 Insightful progress tracking</li>
              <li>🧠 Designed for long-term improvement</li>
            </ul>
          </div>
        </section>

        {/* OUR MISSION */}
        <section className="text-center space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Our Mission
          </h2>
          <p className="mx-auto max-w-4xl font-sans leading-7 text-secondary">
            Our mission is to make typing practice engaging, measurable, and
            effective. We want to help millions of users build a habit of daily
            practice that leads to real, lasting improvement.
          </p>
        </section>

        {/* WHY ORANGETYPE */}
        <section className="space-y-10">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Why Choose OrangeType?
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Clean & Focused UI',
                desc: 'Minimal distractions so you can focus purely on improving your typing.'
              },
              {
                title: 'Real-Time Feedback',
                desc: 'Instant WPM, accuracy, and error insights after every session.'
              },
              {
                title: 'Built for Consistency',
                desc: 'Designed to encourage daily practice and long-term growth.'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="static-card p-6 transition hover:-translate-y-1 hover:border-primary/50"
              >
                <h3 className="text-xl font-medium text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-6 text-secondary">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* OUR VALUES */}
        <section className="space-y-8">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              'Simplicity',
              'Consistency',
              'Accuracy',
              'User-First Design'
            ].map((value, index) => (
              <div
                key={index}
                className="static-card p-6 text-center"
              >
                <p className="text-lg text-primary font-medium">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FUTURE ROADMAP */}
        <section className="text-center space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            What’s Coming Next
          </h2>
          <p className="mx-auto max-w-4xl font-sans leading-7 text-secondary">
            We’re actively working on advanced analytics, personalized practice
            modes, leaderboards, and competitive challenges to make OrangeType
            even more powerful and fun.
          </p>
        </section>

        {/* CTA */}
        <section className="static-card space-y-6 px-6 py-10 text-center sm:px-10 sm:py-12">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Start Typing Smarter Today
          </h2>
          <p className="font-sans text-secondary">
            Join OrangeType and turn typing practice into a daily habit.
          </p>
          <Link href="/" className="inline-flex rounded-lg bg-primary px-7 py-3 font-semibold text-white transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            Start Practicing
          </Link>
        </section>

      </div>
    </StaticPageShell>
  )
}

export default AboutUs
