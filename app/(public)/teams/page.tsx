import { Metadata } from "next";
import { InstagramIcon, LinkedinIcon, XIcon } from '@/app/icons'
import StaticPageShell from '@/app/components/StaticContent/StaticPageShell'
import Image from 'next/image'
import Link from 'next/link'
import founder from "@/app/assets/founders/mohit_agarwal.png";
import prince from "@/app/assets/founders/prince.jpeg";
import bhavana from "@/app/assets/founders/bhavana.png";
import mohini from "@/app/assets/founders/mohini.jpeg";
import manish from "@/app/assets/founders/manish.jpg";
import JsonLd from '@/app/components/JsonLd'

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
      <JsonLd
        data={{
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
        }}
      />

      <StaticPageShell
        title="Meet the OrangeType Team"
        eyebrow="The people behind the product"
        description="A passionate group of builders, designers, and problem-solvers crafting a fast, focused, and delightful typing experience."
        wide
      >
        <div className="space-y-16 sm:space-y-20">
        <section>
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Founders</h2>
          <div className="grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
            {
              founders?.map((founder, index) =>
                <div key={index}
                  className="static-card group relative aspect-[4/5] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-primary/50">
                  {/* IMAGE */}
                  <Image
                    src={founder.image}
                    alt={founder.name + " " + founder.role}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* OVERLAY */}
                  <div
                    className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-black via-black/80 to-transparent p-5 pt-16">
                    <h3 className="whitespace-nowrap font-semibold text-white">
                      {founder.name}
                    </h3>
                    <p className="whitespace-nowrap font-sans text-sm text-secondary">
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
        <section>
          <h2 className='mb-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl'>Our Core Team</h2>
          <p className='max-w-3xl font-sans leading-7 text-secondary'>Meet the dedicated team behind OrangeType, where passion meets performance. Each member brings unique skills and a shared commitment to delivering exceptional typing experiences.</p>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreTeams?.map((team, index) => (
              <div
                key={index}
                className="static-card group relative aspect-[4/5] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-primary/50"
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
                  className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-black via-black/80 to-transparent p-5 pt-16"
                >
                  <h3 className="truncate font-semibold text-white">
                    {team.name}
                  </h3>

                  <p className="truncate font-sans text-sm text-secondary">
                    {team.role}
                  </p>

                  <div className="flex items-center gap-3">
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
        </div>
      </StaticPageShell>
    </>
  )
}

export default Teams
