import { Metadata } from "next";
import { InstagramIcon, LinkedinIcon, XIcon } from '@/app/icons'
import PageLayout from '@/app/Layout/PageLayout'
import Image from 'next/image'
import Link from 'next/link'
import founder from "@/app/assets/founders/mohit_agarwal.png";
import prince from "@/app/assets/founders/prince.jpeg";
import bhavana from "@/app/assets/founders/bhavana.png";
import mohini from "@/app/assets/founders/mohini.jpeg";
import manish from "@/app/assets/founders/manish.jpg";

const isP = process.env.NEXT_PUBLIC_ENV === 'production'

export const metadata: Metadata = {
  metadataBase: new URL('https://orangetype.in'),

  title: 'Our Team | OrangeType',
  description:
    'Meet the founders and core team behind OrangeType, a modern typing practice platform built with passion and precision.',

  creator: 'OrangeType',
  keywords: [
    'OrangeType team',
    'typing practice platform',
    'typing test founders',
    'learn typing online',
  ],

  robots: {
    index: isP,
    follow: isP,
    nocache: !isP,
  },

  alternates: {
    canonical: 'https://orangetype.in/teams',
  },

  openGraph: {
    title: 'Our Team | OrangeType',
    description:
      'Get to know the founders and people building OrangeType.',
    url: 'https://orangetype.in/teams',
    siteName: 'OrangeType',
    type: 'website',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'OrangeType Team',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Our Team | OrangeType',
    description:
      'Meet the founders and team members behind OrangeType.',
    images: ['/og-default.png'],
  },
}

const founders = [
  {
    name: 'Mohit Agarwal',
    image: founder,
    role: 'Founder & CTO',
    socialMedia: {
      linkedin: 'https://www.linkedin.com/in/agarwal24/',
      x: 'https://x.com/memohithun',
      instagram: 'https://www.instagram.com/memohithun/'
    }
  },
  {
    name: 'Prince Yaduwanshi',
    image: prince,
    role: 'Co-Founder & Design Architect',
    socialMedia: {
      // linkedin: 'https://www.linkedin.com/in/agarwal24/',
      x: 'https://x.com/Prince_x108',
      instagram: 'https://www.instagram.com/prince.108x?igsh=MXJqbWVkNHp3bXV6Zw=='
    }
  },
]
const coreTeams = [
  {
    name: 'Manish',
    image: manish,
    role: 'Frontend Developer',
  },
  {
    name: 'Bhavana Khatri',
    image: bhavana,
    role: 'AI-ML Developer & Technical Support',
    linkedin: 'https://www.linkedin.com/in/bhavana-khatri-1a7030221/'
  },
  {
    name: 'Mohini Magar',
    image: mohini,
    role: 'Senior QA Tester',
    linkedin: 'https://www.linkedin.com/in/mohini-magar-506064298/'
  },

]
const Teams = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://orangetype.in",
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Team",
                "item": "https://orangetype.in/teams",
              },
            ],
          }),
        }}
      />

      <PageLayout>
        <section className='flex justify-between max-lg:gap-15 max-lg:flex-col max-lg:py-10 max-sm:px-6 px-10 xl:px-0 max-lg:my-0 my-35'>
          <div className='flex flex-col justify-between max-lg:w-full w-1/2'>
            <div className="max-lg:flex text-7xl max-md:text-3xl max-md:gap-4 max-lg:gap-10 justify-center">
              <h2 className='font-bold mb-2'>MEET</h2>
              <h2 className='font-bold mb-2'>THE</h2>
              <h2 className='font-bold mb-2'>TEAM</h2>
            </div>
            <p className='text-gray-300 max-lg:text-center  max-lg:text-md'>A passionate group of builders, designers, and problem-solvers dedicated to crafting a fast, focused, and delightful typing experience. Every feature is shaped by precision, performance, and a love for continuous improvement.</p>
          </div>
          <div className="flex max-md:w-3/4 max-sm:w-full h-105 w-105 gap-4 max-lg:w-1/2  max-lg:mx-auto">
            {
              founders?.map((founder, index) =>
                <div key={index}
                  className="group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ease-out hover:flex-[1.4]">
                  {/* IMAGE */}
                  <Image
                    src={founder.image}
                    alt={founder.name + " " + founder.role}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* OVERLAY */}
                  <div
                    className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 gap-2 flex flex-col">
                    <h4 className="text-white whitespace-nowrap font-semibold text-sm">
                      {founder.name}
                    </h4>
                    <p className="text-gray-300 whitespace-nowrap text-xs">
                      {founder.role}
                    </p>
                    <div className='flex items-center gap-3'>
                      {founder.socialMedia.x && <Link href={founder.socialMedia.x} target='_blank' rel='noopener noreferrer'><XIcon /></Link>}
                      {founder.socialMedia.linkedin && <Link href={founder.socialMedia.linkedin} target='_blank' rel='noopener noreferrer'><LinkedinIcon /></Link>}
                      {founder.socialMedia.instagram && <Link href={founder.socialMedia.instagram} target='_blank' rel='noopener noreferrer'><InstagramIcon /></Link>}
                    </div>
                  </div>
                </div>

              )
            }
          </div>
        </section>
        <section className='text-center mt-10 max-sm:px-6 mb-10'>
          <h2 className='text-7xl font-bold mb-2 max-md:text-3xl'>OUR CORE TEAM</h2>
          <p className='text-gray-300 '>Meet the dedicated team behind OrangeType, where passion meets performance. Each member brings unique skills and a shared commitment to delivering exceptional typing experiences.</p>
          <div
            className="
    grid
    grid-cols-3
    max-md:grid-cols-2
    max-sm:grid-cols-1
    gap-6
    mt-10 max-md:px-6
    h-105 max-md:h-180
  "
          >
            {coreTeams?.map((team, index) => (
              <div
                key={index}
                className="
        group
        relative
        overflow-hidden
        rounded-xl
        transition-all
        duration-500
        ease-out
        hover:scale-105
      "
              >
                {/* IMAGE */}
                <Image
                  src={team.image}
                  alt={team.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* OVERLAY */}
                <div
                  className="
          absolute inset-x-0 bottom-0
          translate-y-full
          group-hover:translate-y-0
          transition-all
          duration-500
          ease-out
          bg-gradient-to-t
          from-black/80
          via-black/50
          to-transparent
          p-4
          flex
          flex-col
          gap-2
        "
                >
                  <h4 className="text-white font-semibold text-sm truncate">
                    {team.name}
                  </h4>

                  <p className="text-gray-300 text-xs truncate">
                    {team.role}
                  </p>

                  <div className="flex items-center justify-center gap-3">
                    {team.linkedin && (
                      <Link target="_blank" rel="noopener noreferrer" href={team.linkedin}>
                        <LinkedinIcon />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </section>
      </PageLayout>
    </>
  )
}

export default Teams
