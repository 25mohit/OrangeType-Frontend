import React from 'react'
import ForgotPasswordUI from './ForgotPasswordUI'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Forgot Password | OrangeType",
    description:
        "Reset your OrangeType account password securely. Enter your registered email to receive password recovery instructions.",

    robots: {
        index: false,
        follow: false,
    },

    alternates: {
        canonical: "https://orangetype.in/forgot-password",
    },
};

const page = () => {
    return (
        <ForgotPasswordUI />
    )
}

export default page