import PageLayout from '@/app/Layout/PageLayout'
import React from 'react'
import { Metadata } from "next";
import BackButton from '@/app/components/Utils/BackButton';

const isP = process.env.NEXT_PUBLIC_ENV === 'production'

export const metadata: Metadata = {
    metadataBase: new URL('https://orangetype.in'),

    title: 'Privacy Policy | OrangeType',
    description:
        'Learn how OrangeType collects, uses, stores, and protects your personal data.',

    creator: 'OrangeType',

    robots: {
        index: isP,
        follow: isP,
        nocache: !isP,
    },
    alternates: {
        canonical: 'https://orangetype.in/privacy-policy',
    },
    openGraph: {
        title: 'Privacy Policy | OrangeType',
        description:
            'Privacy policy explaining how OrangeType handles user data and protects your privacy.',
        url: 'https://orangetype.in/privacy-policy',
        siteName: 'OrangeType',
        type: 'article',
        images: [
            {
                url: '/og-default.png', // add a generic OG image
                width: 1200,
                height: 630,
                alt: 'OrangeType',
            },
        ],
    },

    twitter: {
        card: 'summary_large_image',
        title: 'Privacy Policy | OrangeType',
        description:
            'Understand how OrangeType collects and protects your personal information.',
        images: ['/og-default.png'],
    },
}

const PrivacyPolicy = () => {
    return (
        <PageLayout>
            <section className="py-12 px-10 xl:px-0 max-sm:px-5 text-white">
                {/* Title */}
                <div className='flex gap-2 items-center mb-2'>
                    <BackButton />
                    <h1 className="text-3xl md:text-4xl font-bold text-primary">
                        Privacy Policy
                    </h1>
                </div>
                <p className="text-sm text-disabled mb-8">
                    Last updated: December 2025
                </p>

                {/* Intro */}
                <p className="mb-6 text-base leading-relaxed">
                    At <span className="text-primary font-medium">OrangeType</span>, your
                    privacy is extremely important to us. This Privacy Policy explains how
                    we collect, use, store, and protect your information when you use our
                    typing practice platform, website, and related services.
                </p>

                <p className="mb-6 text-base leading-relaxed">
                    By accessing or using OrangeType, you agree to the collection and use
                    of information in accordance with this Privacy Policy.
                </p>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    1. Information We Collect
                </h2>

                <h3 className="text-lg font-medium mt-4 mb-2">
                    a. Personal Information
                </h3>
                <p className="text-base leading-relaxed mb-4">
                    When you create an account or interact with OrangeType, we may collect
                    personal information such as:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-base">
                    <li>Name or username</li>
                    <li>Email address</li>
                    <li>Login credentials (encrypted)</li>
                </ul>

                <h3 className="text-lg font-medium mt-6 mb-2">
                    b. Usage & Performance Data
                </h3>
                <p className="text-base leading-relaxed mb-4">
                    To improve our services, we automatically collect usage-related data,
                    including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-base">
                    <li>Typing speed (WPM)</li>
                    <li>Accuracy and test results</li>
                    <li>Practice history and progress</li>
                    <li>Device and browser information</li>
                </ul>

                <h3 className="text-lg font-medium mt-6 mb-2">
                    c. Cookies & Tracking Technologies
                </h3>
                <p className="text-base leading-relaxed mb-4">
                    We use cookies and similar technologies to enhance user experience,
                    remember preferences, analyze usage, and maintain secure sessions.
                </p>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    2. How We Use Your Information
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    We use the collected information for the following purposes:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-base">
                    <li>To provide and maintain the OrangeType platform</li>
                    <li>To personalize your typing practice experience</li>
                    <li>To track performance, progress, and statistics</li>
                    <li>To improve platform features and usability</li>
                    <li>To communicate updates, alerts, or support responses</li>
                </ul>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    3. Data Storage & Security
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    We implement industry-standard security measures to protect your data
                    against unauthorized access, alteration, disclosure, or destruction.
                    Passwords are encrypted, and sensitive data is handled with care.
                </p>
                <p className="text-base leading-relaxed mb-4">
                    However, no method of transmission over the internet or electronic
                    storage is 100% secure. While we strive to protect your data, we cannot
                    guarantee absolute security.
                </p>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    4. Sharing of Information
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    OrangeType does <span className="font-medium">not sell</span>, trade, or
                    rent your personal information to third parties. We may share
                    information only in the following cases:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-base">
                    <li>With trusted service providers for hosting or analytics</li>
                    <li>To comply with legal obligations or law enforcement requests</li>
                    <li>To protect the rights, safety, and integrity of OrangeType</li>
                </ul>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    5. Third-Party Services
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    OrangeType may contain links to third-party websites or services. We
                    are not responsible for the privacy practices or content of those
                    external platforms. We encourage you to review their privacy policies
                    before providing any information.
                </p>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    6. Your Rights & Choices
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    You have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-base">
                    <li>Access and review your personal data</li>
                    <li>Request correction of inaccurate information</li>
                    <li>Request deletion of your account and data</li>
                    <li>Disable cookies through your browser settings</li>
                </ul>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    7. Children’s Privacy
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    OrangeType does not knowingly collect personal information from
                    children under the age of 13. If you believe a child has provided us
                    with personal data, please contact us so we can take appropriate
                    action.
                </p>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    8. Changes to This Privacy Policy
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    We may update this Privacy Policy from time to time. Any changes will
                    be posted on this page with an updated revision date. Continued use of
                    OrangeType after changes indicates acceptance of the updated policy.
                </p>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    9. Contact Us
                </h2>
                <p className="text-base leading-relaxed">
                    If you have any questions or concerns about this Privacy Policy or how
                    your data is handled, please contact us at:
                    <br />
                    <span className="text-primary font-medium">
                        support@orangetype.com
                    </span>
                </p>

                {/* Footer Note */}
                <p className="mt-12 text-sm text-disabled">
                    By using OrangeType, you acknowledge that you have read and understood
                    this Privacy Policy and agree to its terms.
                </p>
            </section>
        </PageLayout>
    )
}

export default PrivacyPolicy
