import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"
// import FacebookProvider from "next-auth/providers/facebook"
// import AppleProvider from "next-auth/providers/apple"
import GitLabProvider from "next-auth/providers/gitlab"
import type { JWT } from "next-auth/jwt"
import TwitterProvider from "next-auth/providers/twitter"

declare module "next-auth/jwt" {
    interface JWT {
        provider?: string
        providerId?: string
    }
}

declare module "next-auth" {
    interface Session {
        user?: {
            name?: string | null
            email?: string | null
            image?: string | null
            provider?: string
            providerId?: string
        }
    }
}

const handler = NextAuth({
    debug: true,
    providers: [
        GoogleProvider({
            clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
            clientSecret: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_SECRET!,
        }),

        GitHubProvider({
            clientId: process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID!,
            clientSecret: process.env.NEXT_PUBLIC_GITHUB_CLIENT_SECRET!,
        }),
        GitLabProvider({
            clientId: process.env.NEXT_PUBLIC_GITLAB_CLIENT_ID!,
            clientSecret: process.env.NEXT_PUBLIC_GITLAB_CLIENT_SECRET!,
        }),
        TwitterProvider({
            clientId: process.env.NEXT_PUBLIC_TWITTER_CLIENT_ID!,
            clientSecret: process.env.NEXT_PUBLIC_TWITTER_CLIENT_SECRET!,
            version: "2.0",
        }),
        // FacebookProvider({
        //     clientId: process.env.FACEBOOK_CLIENT_ID!,
        //     clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
        // }),

        // AppleProvider({
        //     clientId: process.env.APPLE_CLIENT_ID!,
        //     clientSecret: {
        //         appleId: process.env.APPLE_ID!,
        //         teamId: process.env.APPLE_TEAM_ID!,
        //         privateKey: process.env.APPLE_PRIVATE_KEY!,
        //         keyId: process.env.APPLE_KEY_ID!,
        //     },
        // }),
    ],

    secret: process.env.NEXT_PUBLIC_SECRET,

    session: {
        strategy: "jwt",
    },
    callbacks: {
        async jwt({ token, account, user }) {
            // First login only
            if (account) {
                token.provider = account.provider
                token.providerId = account.providerAccountId
            }

            if (user) {
                token.email = user.email
                token.name = user.name
                token.image = user.image
            }

            return token
        },

        async session({ session, token }) {
            // expose provider info to client
            if (session.user) {
                session.user.provider = token.provider as string
                session.user.providerId = token.providerId as string
            }
            return session
        },
    },
})

export { handler as GET, handler as POST }
