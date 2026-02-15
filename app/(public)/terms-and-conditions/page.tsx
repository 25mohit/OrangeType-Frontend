import PageLayout from '@/app/Layout/PageLayout'
import React from 'react'
import { Metadata } from "next";
import BackButton from '@/app/components/Utils/BackButton';

const isP = process.env.NEXT_PUBLIC_ENV === 'production'

export const metadata: Metadata = {
    metadataBase: new URL('https://orangetype.in'),

    title: 'Terms & Conditions | OrangeType',
    description:
        'Read the terms and conditions governing the use of the OrangeType typing practice platform.',

    creator: 'OrangeType',

    robots: {
        index: isP,
        follow: isP,
        nocache: !isP,
    },

    alternates: {
        canonical: 'https://orangetype.in/terms-and-conditions',
    },

    openGraph: {
        title: 'Terms & Conditions | OrangeType',
        description:
            'Terms and conditions for using the OrangeType website and services.',
        url: 'https://orangetype.in/terms-and-conditions',
        siteName: 'OrangeType',
        type: 'article',
        images: [
            {
                url: '/og-default.png',
                width: 1200,
                height: 630,
                alt: 'OrangeType - Typing Practice Platform',
            },
        ],
    },

    twitter: {
        card: 'summary_large_image',
        title: 'Terms & Conditions | OrangeType',
        description:
            'Review the terms and conditions for using the OrangeType platform.',
        images: ['/og-default.png'],
    },
}

const TermsAndConditions = () => {
    return (
        <PageLayout>
            <section className="py-12 px-10 xl:px-0 max-sm:px-5">
                {/* Title */}
                <div className='flex gap-2 items-center mb-2'>
                    <BackButton />
                    <h1 className="text-3xl md:text-4xl font-bold text-primary">
                        Terms & Conditions
                    </h1>
                </div>
                <p className="text-sm text-disabled mb-8">
                    Last updated: December 2025
                </p>

                {/* Intro */}
                <p className="mb-6 text-base leading-relaxed">
                    Welcome to <span className="text-primary font-medium">OrangeType</span>.
                    These Terms and Conditions (&quot;Terms&quot;) govern your access to and
                    use of our typing practice platform, website, and related services.
                    By accessing or using OrangeType, you agree to be bound by these Terms.
                    If you do not agree with any part of these Terms, please discontinue
                    use of the platform.
                </p>

                {/* Section */}
                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    1. Acceptance of Terms
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    By accessing, browsing, or using OrangeType, you confirm that you have
                    read, understood, and agreed to these Terms. These Terms apply to all
                    visitors, registered users, and any other individuals who access the
                    service.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    2. Description of Service
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    OrangeType is an online typing practice platform designed to help users
                    improve typing speed, accuracy, and consistency. Features may include
                    typing tests, statistics, leaderboards, progress tracking, and other
                    educational tools. We reserve the right to modify or discontinue any
                    part of the service at any time without prior notice.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    3. User Eligibility
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    You must be at least 13 years of age to use OrangeType. If you are under
                    18, you may use the platform only with the involvement and consent of
                    a parent or legal guardian.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    4. User Accounts
                </h2>
                <ul className="list-disc pl-6 space-y-2 text-base text-white">
                    <li>
                        You are responsible for maintaining the confidentiality of your
                        account credentials.
                    </li>
                    <li>
                        You agree to provide accurate and up-to-date information during
                        registration.
                    </li>
                    <li>
                        You are responsible for all activities that occur under your
                        account.
                    </li>
                    <li>
                        OrangeType reserves the right to suspend or terminate accounts that
                        violate these Terms.
                    </li>
                </ul>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    5. Acceptable Use Policy
                </h2>
                <p className="text-base leading-relaxed mb-3">
                    You agree not to use OrangeType for any unlawful or prohibited purpose,
                    including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-base">
                    <li>Attempting to hack, exploit, or disrupt the platform</li>
                    <li>Using bots, scripts, or automated tools to manipulate scores</li>
                    <li>Uploading malicious or harmful content</li>
                    <li>Impersonating another user or entity</li>
                </ul>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    6. Intellectual Property
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    All content on OrangeType, including text, graphics, logos, design,
                    code, and functionality, is the intellectual property of OrangeType
                    unless otherwise stated. You may not copy, reproduce, distribute, or
                    create derivative works without prior written permission.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    7. User-Generated Content
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    If you submit content to OrangeType (such as feedback or comments), you
                    grant us a non-exclusive, worldwide, royalty-free license to use,
                    reproduce, and display such content for platform-related purposes.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    8. Privacy Policy
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    Your privacy is important to us. Please review our Privacy Policy to
                    understand how we collect, use, and protect your information. By using
                    OrangeType, you consent to our data practices.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    9. Disclaimers
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    OrangeType is provided on an &quot;as is&quot; and &quot;as available&quot;
                    basis. We do not guarantee uninterrupted access, error-free operation,
                    or accuracy of results. Typing scores and statistics are indicative
                    only and should not be considered professional certification.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    10. Limitation of Liability
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    To the fullest extent permitted by law, OrangeType shall not be liable
                    for any indirect, incidental, consequential, or punitive damages
                    arising from your use of the platform.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    11. Termination
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    We reserve the right to suspend or terminate your access to OrangeType
                    at any time, with or without notice, if you violate these Terms or
                    engage in conduct that harms the platform or other users.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    12. Changes to Terms
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    We may update these Terms from time to time. Any changes will be
                    effective immediately upon posting. Continued use of OrangeType after
                    changes constitutes acceptance of the updated Terms.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    13. Governing Law
                </h2>
                <p className="text-base leading-relaxed mb-4">
                    These Terms shall be governed by and construed in accordance with the
                    laws of your applicable jurisdiction, without regard to conflict of
                    law principles.
                </p>

                <h2 className="text-xl font-semibold text-primary mt-10 mb-3">
                    14. Contact Us
                </h2>
                <p className="text-base leading-relaxed">
                    If you have any questions about these Terms & Conditions, please
                    contact us at:
                    <br />
                    <span className="text-primary font-medium">
                        support@orangetype.com
                    </span>
                </p>

                {/* Footer Note */}
                <p className="mt-12 text-sm text-disabled">
                    By continuing to use OrangeType, you acknowledge that you have read,
                    understood, and agreed to these Terms & Conditions.
                </p>
            </section>
        </PageLayout>
    )
}

export default TermsAndConditions
