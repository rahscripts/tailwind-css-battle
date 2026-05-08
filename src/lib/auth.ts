import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';
import Google from 'next-auth/providers/google';
import Twitter from 'next-auth/providers/twitter';
import type { NextAuthConfig } from 'next-auth';

// Build providers list dynamically — skip unconfigured ones
const providers: NextAuthConfig['providers'] = [];

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  providers.push(
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    })
  );
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

if (process.env.TWITTER_CLIENT_ID && process.env.TWITTER_CLIENT_SECRET) {
  providers.push(
    Twitter({
      clientId: process.env.TWITTER_CLIENT_ID,
      clientSecret: process.env.TWITTER_CLIENT_SECRET,
    })
  );
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers,
  secret: process.env.NEXTAUTH_SECRET || 'dev-secret-change-me',
  callbacks: {
    async signIn({ user, account }) {
      try {
        // Dynamically import to avoid issues when MongoDB is not configured
        const { connectToDatabase } = await import('@/lib/mongodb');
        const UserModel = (await import('@/models/User')).default;

        await connectToDatabase();
        const existingUser = await UserModel.findOne({ email: user.email });

        if (!existingUser) {
          await UserModel.create({
            name: user.name || 'Anonymous',
            email: user.email,
            image: user.image || '',
            provider: account?.provider || 'github',
          });
        }
      } catch (error) {
        console.error('Error during sign in:', error);
      }
      return true;
    },
    async session({ session }) {
      try {
        if (session.user?.email) {
          const { connectToDatabase } = await import('@/lib/mongodb');
          const UserModel = (await import('@/models/User')).default;

          await connectToDatabase();
          const dbUser = await UserModel.findOne({ email: session.user.email });
          if (dbUser) {
            (session as any).userId = dbUser._id.toString();
          }
        }
      } catch (error) {
        console.error('Error fetching user for session:', error);
      }
      return session;
    },
  },
});
