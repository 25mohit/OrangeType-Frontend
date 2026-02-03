import PageLayout from '@/app/Layout/PageLayout'
import { Metadata } from "next";

const isP = process.env.NEXT_PUBLIC_ENV === 'production';

export const metadata: Metadata = {
  metadataBase: new URL('https://orangetype.in'),

  title: 'About OrangeType | Online Typing Practice Platform',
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
    <PageLayout>
      <div className="w-full flex flex-col gap-15 px-10 max-sm:px-5 xl:px-0 text-white my-16">

        {/* HERO SECTION */}
        <section className="text-center space-y-6">
          <h1 className="text-5xl max-sm:text-3xl font-bold leading-tight">
            About <span className="text-primary">OrangeType</span>
          </h1>
          <p className="text-secondary">
            OrangeType is a modern typing practice platform designed to help you
            improve speed, accuracy, and confidence — one keystroke at a time.
          </p>
        </section>

        {/* WHO WE ARE */}
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-gray-300">
              Who We Are
            </h2>
            <p className="text-gray-400">
              We are passionate developers and productivity enthusiasts who
              believe that typing is a foundational skill for the digital world.
              Whether you're a student, professional, or creator, faster and
              more accurate typing gives you a real edge.
            </p>
            <p className="text-gray-400">
              OrangeType was built with a focus on clean design, meaningful
              analytics, and distraction-free practice.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-[#ff7a18]/10 to-transparent p-8">
            <ul className="space-y-4 text-primary/80">
              <li>⚡ Performance-focused experience</li>
              <li>🎯 Accuracy-first training</li>
              <li>📊 Insightful progress tracking</li>
              <li>🧠 Designed for long-term improvement</li>
            </ul>
          </div>
        </section>

        {/* OUR MISSION */}
        <section className="text-center space-y-6">
          <h2 className="text-3xl font-semibold text-gray-300">
            Our Mission
          </h2>
          <p className="max-w-4xl mx-auto text-gray-400">
            Our mission is to make typing practice engaging, measurable, and
            effective. We want to help millions of users build a habit of daily
            practice that leads to real, lasting improvement.
          </p>
        </section>

        {/* WHY ORANGETYPE */}
        <section className="space-y-10">
          <h2 className="text-3xl font-semibold text-gray-300 text-center">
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
                className="rounded-xl border border-white/10 p-6 bg-white/5 hover:bg-white/10 transition"
              >
                <h3 className="text-xl font-medium text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* OUR VALUES */}
        <section className="space-y-8">
          <h2 className="text-3xl font-semibold text-gray-300 text-center">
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
                className="text-center rounded-lg border border-white/10 p-6"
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
          <h2 className="text-3xl font-semibold text-gray-300">
            What’s Coming Next
          </h2>
          <p className="max-w-4xl mx-auto text-gray-400">
            We’re actively working on advanced analytics, personalized practice
            modes, leaderboards, and competitive challenges to make OrangeType
            even more powerful and fun.
          </p>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6">
          <h2 className="text-3xl font-semibold text-gray-300">
            Start Typing Smarter Today
          </h2>
          <p className="text-gray-400">
            Join OrangeType and turn typing practice into a daily habit.
          </p>
          <button className="px-8 py-3 rounded-full bg-color-primary text-primary border border-primary cursor-pointer font-semibold hover:opacity-90 transition">
            Start Practicing
          </button>
        </section>

      </div>
    </PageLayout>
  )
}

export default AboutUs
